import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export enum EntityType {
    TRANSACTION = 'transaction',
    CONTAINER_RECEIPT = 'container_receipt',
    CONTAINER_ITEM = 'container_item',
    DAILY_BALANCE = 'daily_balance',
}

export class SyncPayloadDto {
    @IsEnum(EntityType)
    entityType: EntityType;

    @IsString()
    @IsNotEmpty()
    entityId: string;

    @IsString()
    @IsNotEmpty()
    payload: string; // JSON stringified entity
}