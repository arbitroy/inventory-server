import { Entity, Column, CreateDateColumn, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity('daily_balances')
export class DailyBalance {
    @PrimaryColumn('uuid')
    id: string;

    @Column('date')
    date: Date;

    @Column('uuid')
    productId: string;

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'productId' })
    product: Product;

    @Column()
    openingBalance: number;

    @Column()
    totalIn: number;

    @Column()
    totalOut: number;

    @Column()
    expectedBalance: number;

    @Column()
    closingBalance: number;

    @Column()
    variance: number;

    @Column('decimal', { precision: 5, scale: 2 })
    variancePercentage: number;

    @Column({ nullable: true })
    varianceNotes: string;

    @Column({ nullable: true })
    closedBy: string;

    @Column({ nullable: true })
    closedAt: number;

    @CreateDateColumn()
    createdAt: Date;
}