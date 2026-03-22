import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SyncController } from './sync.controller';
import { SyncService } from './sync.service';
import { Transaction } from '@/database/entities/transaction.entity';
import { ContainerReceipt } from '@/database/entities/container-receipt.entity';
import { ContainerItem } from '@/database/entities/container-item.entity';
import { DailyBalance } from '@/database/entities/daily-balance.entity';
import { Product } from '@/database/entities/product.entity';
import { SyncLog } from '@/database/entities/sync-log.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Transaction,
            ContainerReceipt,
            ContainerItem,
            DailyBalance,
            Product,
            SyncLog,
        ]),
    ],
    controllers: [SyncController],
    providers: [SyncService],
})
export class SyncModule { }