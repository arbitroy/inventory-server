import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SyncPayloadDto, EntityType } from './dto/sync-payload.dto';
import { SyncResponseDto } from './dto/sync-response.dto';
import { Transaction } from '@/database/entities/transaction.entity';
import { ContainerReceipt } from '@/database/entities/container-receipt.entity';
import { ContainerItem } from '@/database/entities/container-item.entity';
import { DailyBalance } from '@/database/entities/daily-balance.entity';
import { Product } from '@/database/entities/product.entity';
import { SyncLog } from '@/database/entities/sync-log.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SyncService {
    private readonly logger = new Logger(SyncService.name);

    constructor(
        @InjectRepository(Transaction)
        private transactionRepo: Repository<Transaction>,
        @InjectRepository(ContainerReceipt)
        private containerReceiptRepo: Repository<ContainerReceipt>,
        @InjectRepository(ContainerItem)
        private containerItemRepo: Repository<ContainerItem>,
        @InjectRepository(DailyBalance)
        private dailyBalanceRepo: Repository<DailyBalance>,
        @InjectRepository(Product)
        private productRepo: Repository<Product>,
        @InjectRepository(SyncLog)
        private syncLogRepo: Repository<SyncLog>,
    ) { }

    async processSync(payload: SyncPayloadDto): Promise<SyncResponseDto> {
        const logId = uuidv4();

        try {
            this.logger.log(`[${logId}] Processing: ${payload.entityType}/${payload.entityId}`);

            // Parse the JSON payload
            let entity: any;
            try {
                entity = JSON.parse(payload.payload);
            } catch (e) {
                throw new BadRequestException('Invalid JSON payload');
            }

            // Route to appropriate handler
            switch (payload.entityType) {
                case EntityType.TRANSACTION:
                    await this.syncTransaction(entity);
                    break;
                case EntityType.CONTAINER_RECEIPT:
                    await this.syncContainerReceipt(entity);
                    break;
                case EntityType.CONTAINER_ITEM:
                    await this.syncContainerItem(entity);
                    break;
                case EntityType.DAILY_BALANCE:
                    await this.syncDailyBalance(entity);
                    break;
                default:
                    throw new BadRequestException(`Unknown entity type: ${payload.entityType}`);
            }

            // Log successful sync
            await this.syncLogRepo.save({
                id: logId,
                entityType: payload.entityType,
                entityId: payload.entityId,
                operation: 'insert',
                payload: payload.payload,
                isProcessed: true,
                processedAt: new Date(),
            });

            this.logger.log(`[${logId}] ✓ Synced: ${payload.entityType}/${payload.entityId}`);

            return {
                success: true,
                message: `${payload.entityType} synced successfully`,
                recordsProcessed: 1,
            };
        } catch (error) {
            this.logger.error(`[${logId}] Error: ${error.message}`, error.stack);

            // Log failed sync
            await this.syncLogRepo.save({
                id: logId,
                entityType: payload.entityType,
                entityId: payload.entityId,
                operation: 'insert',
                payload: payload.payload,
                errorMessage: error.message,
                isProcessed: false,
            });

            return {
                success: false,
                error: error.message,
            };
        }
    }

    async processBatchSync(payloads: SyncPayloadDto[]): Promise<SyncResponseDto> {
        this.logger.log(`Batch sync started: ${payloads.length} items`);

        let processed = 0;
        let failed = 0;

        for (const payload of payloads) {
            const result = await this.processSync(payload);
            if (result.success) {
                processed++;
            } else {
                failed++;
            }
        }

        return {
            success: failed === 0,
            message: `Processed ${processed}/${payloads.length} items`,
            recordsProcessed: processed,
        };
    }

    private async syncTransaction(entity: any): Promise<void> {
        const transaction = new Transaction();
        Object.assign(transaction, entity);
        transaction.timestamp = new Date(entity.timestamp);

        // Upsert: insert if not exists, update if exists
        await this.transactionRepo.upsert(transaction, ['id']);
        this.logger.debug(`Transaction upserted: ${transaction.id}`);
    }

    private async syncContainerReceipt(entity: any): Promise<void> {
        const receipt = new ContainerReceipt();
        Object.assign(receipt, entity);
        receipt.createdAt = new Date(entity.createdAt);
        receipt.receivedDate = new Date(entity.receivedDate);

        await this.containerReceiptRepo.upsert(receipt, ['id']);
        this.logger.debug(`Container receipt upserted: ${receipt.id}`);
    }

    private async syncContainerItem(entity: any): Promise<void> {
        const item = new ContainerItem();
        Object.assign(item, entity);
        item.createdAt = new Date(entity.createdAt);

        await this.containerItemRepo.upsert(item, ['id']);
        this.logger.debug(`Container item upserted: ${item.id}`);
    }

    private async syncDailyBalance(entity: any): Promise<void> {
        const balance = new DailyBalance();
        Object.assign(balance, entity);
        balance.id = uuidv4(); // Server-side ID
        balance.date = new Date(entity.date);
        balance.createdAt = new Date();

        await this.dailyBalanceRepo.upsert(balance, ['date', 'productId']);
        this.logger.debug(`Daily balance upserted: ${balance.date}/${balance.productId}`);
    }
}