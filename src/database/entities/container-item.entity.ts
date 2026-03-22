import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ContainerReceipt } from './container-receipt.entity';
import { Product } from './product.entity';

@Entity('container_items')
export class ContainerItem {
    @PrimaryColumn('uuid')
    id: string;

    @Column('uuid')
    receiptId: string;

    @ManyToOne(() => ContainerReceipt, (receipt) => receipt.items, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'receiptId' })
    receipt: ContainerReceipt;

    @Column('uuid')
    productId: string;

    @ManyToOne(() => Product, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'productId' })
    product: Product;

    @Column()
    quantityReceived: number;

    @Column({ nullable: true })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;
}