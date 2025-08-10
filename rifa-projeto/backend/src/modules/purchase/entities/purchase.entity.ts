import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, Index } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { RaffleNumber } from './raffle-number.entity';

export enum PurchaseStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  FAILED = 'FAILED',
  EXPIRED = 'EXPIRED',
}

@Entity('purchases')
export class Purchase {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.purchases)
  user: User;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amountPaid: number;

  @Column('int')
  ticketQuantity: number;

  @Column({ type: 'varchar', nullable: true, unique: true })
  pixTransactionId: string;

  @Column({ type: 'enum', enum: PurchaseStatus, default: PurchaseStatus.PENDING })
  @Index()
  status: PurchaseStatus;

  @OneToMany(() => RaffleNumber, (raffleNumber) => raffleNumber.purchase)
  raffleNumbers: RaffleNumber[];

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  confirmedAt: Date;
}
