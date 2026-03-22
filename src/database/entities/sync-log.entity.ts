import { Entity, PrimaryColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity('sync_logs')
@Index(['entityType', 'entityId'])
export class SyncLog {
    @PrimaryColumn('uuid')
    id: string;

    @Column()
    entityType: string; // 'transaction', 'container_receipt', 'daily_balance'

    @Column('uuid')
    entityId: string;

    @Column()
    operation: string; // 'insert', 'update'

    @Column('text')
    payload: string; // JSON stringified entity

    @Column({ nullable: true })
    errorMessage: string;

    @Column({ default: false })
    isProcessed: boolean;

    @CreateDateColumn()
    receivedAt: Date;

    @Column({ nullable: true })
    processedAt: Date;
}
