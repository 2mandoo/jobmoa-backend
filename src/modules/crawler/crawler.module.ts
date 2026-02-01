import { Module } from '@nestjs/common';
import { CrawlerExecutor } from './executors/crawler-executor';
import { DaangnJobPostingCrawlerStrategy } from './executors/daangn-job-posting';
import {
  DAANGN_JOB_POSTING_CRALWER,
  TOSS_JOB_POSTING_CRALWER,
  YANOLJA_JOB_POSTING_CRALWER,
} from './constants';
import { JobPostingCrawlerRepository } from './job-posting-crawler.repository';
import { BullModule } from '@nestjs/bullmq';
import { JobPostingCralwerProcessor } from './job-posting-cralwer.processor';
import { HttpModule, HttpService } from '@nestjs/axios';
import { TossJobPostingCrawlerStrategy } from './executors/toss-job-posting';
import { YanoljaJobPostingCrawlerStrategy } from './executors/yanolja-job-posting';
import { CrawlerService } from './crawler.service';
import { QUEUE_NAME } from '../queue/queue.constant';

@Module({
  imports: [
    HttpModule,
    BullModule.registerQueue({
      name: QUEUE_NAME.JOB_POSTING_CRAWLER,
      defaultJobOptions: {
        removeOnComplete: {
          age: 60 * 60 * 24, // 24시간
          count: 1000,
        },
        removeOnFail: {
          age: 60 * 60 * 24 * 7, // 7일
        },
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
      },
    }),
  ],
  providers: [
    CrawlerService,
    JobPostingCralwerProcessor,
    JobPostingCrawlerRepository,
    {
      provide: DAANGN_JOB_POSTING_CRALWER,
      useFactory: (httpService: HttpService) =>
        new CrawlerExecutor(new DaangnJobPostingCrawlerStrategy(httpService)),
      inject: [HttpService],
    },
    {
      provide: TOSS_JOB_POSTING_CRALWER,
      useFactory: (httpService: HttpService) =>
        new CrawlerExecutor(new TossJobPostingCrawlerStrategy(httpService)),
      inject: [HttpService],
    },
    {
      provide: YANOLJA_JOB_POSTING_CRALWER,
      useFactory: (httpService: HttpService) =>
        new CrawlerExecutor(new YanoljaJobPostingCrawlerStrategy(httpService)),
      inject: [HttpService],
    },
  ],
  exports: [CrawlerService],
})
export class CrawlerModule {}
