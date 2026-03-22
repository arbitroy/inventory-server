import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity('transactions')
export class Transaction {
    @PrimaryColumn('uuid')
    id: string;

    @Column('uuid')
    productId: string;

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'productId' })
    product: Product;

    @Column()
    type: string; // 'in' or 'out'

    @Column({ nullable: true })
    outReason: string; // 'sales', 'damage', 'adjustment'

    @Column()
    quantity: number;

    @Column()
    userId: string; // Staff ID or name

    @Column({ nullable: true })
    notes: string;

    @Column({ nullable: true })
    receiptItemId: string;

    @Column('decimal', { precision: 10, scale: 2, default: 0 })
    pricePerUnit: number;

    @Column('decimal', { precision: 10, scale: 2, default: 0 })
    totalPrice: number;

    @CreateDateColumn()
    timestamp: Date;
}
