import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseService } from './purchase.service';
import { PurchaseController } from './purchase.controller';
import { Purchase } from './entities/purchase.entity';
import { RaffleNumber } from './entities/raffle-number.entity';
import { User } from '../user/entities/user.entity';
import { ProgressGateway } from '../../shared/websockets/progress.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Purchase, RaffleNumber, User])],
  controllers: [PurchaseController],
  providers: [PurchaseService, ProgressGateway],
})
export class PurchaseModule {}
