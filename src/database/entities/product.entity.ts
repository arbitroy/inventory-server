import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('products')
export class Product {
    @PrimaryColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    size: string;

    @Column({ nullable: true })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;
}