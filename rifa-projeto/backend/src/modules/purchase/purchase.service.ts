import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { Purchase, PurchaseStatus } from './entities/purchase.entity';
import { RaffleNumber } from './entities/raffle-number.entity';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { ProgressGateway } from '../../shared/websockets/progress.gateway';
import axios from 'axios';

@Injectable()
export class PurchaseService {
  private readonly logger = new Logger(PurchaseService.name);
  private readonly livepixApi = axios.create({
    baseURL: 'https://api.livepix.gg',
    headers: {
      'Authorization': `${process.env.LIVEPIX_API_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Purchase) private purchaseRepository: Repository<Purchase>,
    @InjectRepository(RaffleNumber) private raffleNumberRepository: Repository<RaffleNumber>,
    private dataSource: DataSource,
    private progressGateway: ProgressGateway,
  ) {}

  async create(dto: CreatePurchaseDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let user: User;
    try {
      user = await queryRunner.manager.findOneBy(User, { cpf: dto.cpf.replace(/\D/g, '') });
      if (!user) {
        user = queryRunner.manager.create(User, {
          ...dto,
          cpf: dto.cpf.replace(/\D/g, ''),
        });
        await queryRunner.manager.save(user);
      }

      const purchase = queryRunner.manager.create(Purchase, {
        user,
        ticketQuantity: dto.ticketQuantity,
        amountPaid: dto.ticketQuantity * 0.1,
        status: PurchaseStatus.PENDING,
      });
      await queryRunner.manager.save(purchase);
      
      const livepixPayload = {
        name: user.name,
        identifier: purchase.id,
        amount: Math.round(purchase.amountPaid * 100),
        comment: `${purchase.ticketQuantity} bilhetes para Rifa Beneficente`,
      };

      const livepixResponse = await this.livepixApi.post('/pix/qrcodes/dynamic', livepixPayload);
      const chargeData = livepixResponse.data;
      
      purchase.pixTransactionId = purchase.id;
      await queryRunner.manager.save(purchase);
      
      await queryRunner.commitTransaction();

      return {
        purchaseId: purchase.id,
        qrCode: chargeData.qrCodeImage,
        pixCopyPaste: chargeData.qrCodeText,
      };

    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.logger.error('Falha ao criar a compra com LivePix', error.response?.data || error.message);
      throw new HttpException('Erro ao se comunicar com o gateway de pagamento.', HttpStatus.INTERNAL_SERVER_ERROR);
    } finally {
      await queryRunner.release();
    }
  }

  async handleLivepixWebhook(identifier: string) {
    const purchaseId = identifier;

    const purchase = await this.purchaseRepository.findOne({
      where: { id: purchaseId, status: PurchaseStatus.PENDING },
      relations: ['user', 'raffleNumbers'],
    });

    if (!purchase) {
      this.logger.warn(`Webhook para compra paga ${purchaseId} não encontrou uma transação pendente.`);
      return;
    }

    purchase.status = PurchaseStatus.CONFIRMED;
    purchase.confirmedAt = new Date();
    
    await this.generateNumbersForPurchase(purchase);
    const savedPurchase = await this.purchaseRepository.save(purchase);

    const finalPurchase = await this.purchaseRepository.findOne({
        where: { id: savedPurchase.id },
        relations: ['raffleNumbers']
    });

    this.logger.log(`Enviando e-mail de confirmação para ${purchase.user.email}`);
    await this.updateAndBroadcastProgress();
    this.progressGateway.sendPurchaseConfirmation(purchase.id, {
        purchaseId: finalPurchase.id,
        numbers: finalPurchase.raffleNumbers.map(n => n.raffleNumber).sort((a, b) => a - b)
    });

    return { status: 'ok' };
  }

  private async generateNumbersForPurchase(purchase: Purchase) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const results = await queryRunner.query(
        `SELECT nextval('raffle_numbers_id_seq') as num FROM generate_series(1, ${purchase.ticketQuantity})`,
      );
      
      const raffleNumbersToSave = results.map(result => {
        return this.raffleNumberRepository.create({
            raffleNumber: result.num,
            purchase: purchase,
            user: purchase.user,
        });
      });

      await queryRunner.manager.save(raffleNumbersToSave);
      await queryRunner.commitTransaction();
      this.logger.log(`${purchase.ticketQuantity} números gerados para a compra ${purchase.id}`);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.logger.error(`Falha ao gerar números para a compra ${purchase.id}`, error.stack);
    } finally {
      await queryRunner.release();
    }
  }
  
  async getProgress() {
    const result = await this.purchaseRepository
      .createQueryBuilder('purchase')
      .select('SUM(purchase.amountPaid)', 'totalRaised')
      .where('purchase.status = :status', { status: PurchaseStatus.CONFIRMED })
      .getRawOne();
    
    const totalRaised = parseFloat(result.totalRaised) || 0;
    const goal = 1000000;
    return {
      totalRaised,
      goal,
      percentage: (totalRaised / goal) * 100,
    };
  }

  private async updateAndBroadcastProgress() {
    const progress = await this.getProgress();
    this.progressGateway.broadcastProgress(progress);
  }
}
