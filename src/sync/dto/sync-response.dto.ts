export class SyncResponseDto {
    success: boolean;
    message?: string;
    error?: string;
    recordsProcessed?: number;
}