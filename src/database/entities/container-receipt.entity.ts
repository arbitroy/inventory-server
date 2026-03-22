import { Entity, PrimaryColumn, Column, CreateDateColumn, OneToMany, JoinColumn } from 'typeorm';
import { ContainerItem } from './container-item.entity';

@Entity('container_receipts')
export class ContainerReceipt {
    @PrimaryColumn('uuid')
    id: string;

    @Column()
    containerNumber: string;

    @Column()
    status: string; // 'draft', 'completed', 'deleted'

    @Column({ nullable: true })
    notes: string;

    @Column({ default: 0 })
    totalSkus: number;

    @Column({ default: 0 })
    totalUnits: number;

    @CreateDateColumn()
    receivedDate: Date;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => ContainerItem, (item) => item.receipt)
    items: ContainerItem[];
}