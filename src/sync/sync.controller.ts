import { Controller, Post, Body, HttpCode, HttpStatus, Logger } from '@nestjs/common';
import { SyncService } from './sync.service';
import { SyncPayloadDto } from './dto/sync-payload.dto';
import { SyncResponseDto } from './dto/sync-response.dto';

@Controller('api/sync')
export class SyncController {
    private readonly logger = new Logger(SyncController.name);

    constructor(private readonly syncService: SyncService) { }

    @Post('transaction')
    @HttpCode(HttpStatus.OK)
    async syncTransaction(@Body() payload: SyncPayloadDto): Promise<SyncResponseDto> {
        this.logger.debug(`Sync request: ${payload.entityType}/${payload.entityId}`);
        return this.syncService.processSync(payload);
    }

    @Post('batch')
    @HttpCode(HttpStatus.OK)
    async syncBatch(@Body() payloads: SyncPayloadDto[]): Promise<SyncResponseDto> {
        this.logger.debug(`Batch sync: ${payloads.length} items`);
        return this.syncService.processBatchSync(payloads);
    }

    @Post('health')
    @HttpCode(HttpStatus.OK)
    async health(): Promise<{ status: string; timestamp: Date }> {
        return { status: 'ok', timestamp: new Date() };
    }
}
