import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Purchase } from './purchase.entity';
import { User } from '../../user/entities/user.entity';

@Entity('raffle_numbers')
export class RaffleNumber {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'bigint', unique: true })
  @Index()
  raffleNumber: number;

  @ManyToOne(() => Purchase, (purchase) => purchase.raffleNumbers)
  purchase: Purchase;

  @ManyToOne(() => User, (user) => user.purchases)
  @Index()
  user: User;
}
