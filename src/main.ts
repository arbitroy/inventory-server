import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Enable CORS (adjust origin for production)
  app.enableCors({
    origin: '*', // Allow all origins for now, restrict in production
    credentials: true,
  });

  // Global validation pipe with DTO validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.log(`✓ Server running on http://localhost:${port}`);
  logger.log(`✓ Sync endpoint: POST http://localhost:${port}/api/sync/transaction`);
  logger.log(`✓ Health check: GET http://localhost:${port}/health`);
}

bootstrap().catch((err) => {
  console.error('Bootstrap error:', err);
  process.exit(1);
});