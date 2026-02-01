import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    BullModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        connection: {
          url: configService.get('REDIS_URL'),
          // iPv6로 연결 (fly.io에서 upstash redis 연결을 위해 필요)
          // https://fly.io/docs/upstash/redis/#traffic-routing
          family: 6,
        },
      }),
      inject: [ConfigService],
    }),
  ],
})
export class QueueModule {}
