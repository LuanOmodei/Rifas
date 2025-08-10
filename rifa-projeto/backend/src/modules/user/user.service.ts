import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Purchase, PurchaseStatus } from '../purchase/entities/purchase.entity';
import { CheckTicketsDto } from './dto/check-tickets.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Purchase) private purchaseRepository: Repository<Purchase>,
  ) {}

  async findUserHistory(dto: CheckTicketsDto) {
    const user = await this.userRepository.findOneBy({
      cpf: dto.cpf.replace(/\D/g, ''),
      phoneNumber: dto.phoneNumber,
    });

    if (!user) {
      throw new HttpException('Participante não encontrado.', HttpStatus.NOT_FOUND);
    }

    const purchases = await this.purchaseRepository.find({
      where: { user: { id: user.id }, status: PurchaseStatus.CONFIRMED },
      relations: ['raffleNumbers'],
      order: { createdAt: 'DESC' },
    });

    return {
      name: user.name,
      purchases: purchases.map(p => ({
        id: p.id,
        date: p.createdAt,
        quantity: p.ticketQuantity,
        amount: p.amountPaid,
        numbers: p.raffleNumbers.map(n => n.raffleNumber).sort((a, b) => a - b),
      })),
    };
  }
}
