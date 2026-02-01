import { Module } from '@nestjs/common';
import { CompanyModule } from './modules/company/company.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { JobPostingModule } from './modules/job-posting/job-posting.module';
import { CrawlerModule } from './modules/crawler/crawler.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from './modules/config/config.module';
import { CacheModule } from './modules/cache/cache.module';
import { QueueModule } from './modules/queue/queue.module';
import { SentryModule } from './modules/sentry/sentry.module';

@Module({
  imports: [
    ConfigModule,
    SentryModule,
    PrismaModule,
    CacheModule,
    QueueModule,
    ScheduleModule.forRoot(),
    CompanyModule,
    JobPostingModule,
    CrawlerModule,
  ],
})
export class AppModule {}
