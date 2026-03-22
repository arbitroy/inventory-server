import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Product } from './entities/product.entity';
import { Transaction } from './entities/transaction.entity';
import { ContainerReceipt } from './entities/container-receipt.entity';
import { ContainerItem } from './entities/container-item.entity';
import { DailyBalance } from './entities/daily-balance.entity';
import { SyncLog } from './entities/sync-log.entity';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get('DB_HOST', 'localhost'),
                port: configService.get('DB_PORT', 5432),
                username: configService.get('DB_USERNAME', 'inventory_user'),
                password: configService.get('DB_PASSWORD', 'password'),
                database: configService.get('DB_NAME', 'clothes_inventory_db'),
                entities: [Product, Transaction, ContainerReceipt, ContainerItem, DailyBalance, SyncLog],
                synchronize: configService.get('NODE_ENV') === 'development', // Auto-create tables in dev
                logging: configService.get('NODE_ENV') === 'development',
                extra: {
                    max: 20, // Connection pool size
                    idleTimeoutMillis: 30000,
                    connectionTimeoutMillis: 2000,
                },
            }),
        }),
    ],
})
export class DatabaseModule { }