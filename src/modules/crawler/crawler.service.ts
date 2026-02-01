import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { Queue } from 'bullmq';
import { QUEUE_NAME } from '../queue/queue.constant';

@Injectable()
export class CrawlerService {
  constructor(
    @InjectQueue(QUEUE_NAME.JOB_POSTING_CRAWLER)
    private readonly jobPostingCralwerQueue: Queue<{
      target: 'daangn' | 'toss' | 'yanolja';
    }>,
  ) {}

  @Cron('*/10 * * * *', {
    disabled: process.env.NODE_ENV !== 'production',
  })
  runTossJobPostingCralwer() {
    return this.jobPostingCralwerQueue.add('crawl-job-postings', {
      target: 'toss',
    });
  }

  @Cron('*/10 * * * *', {
    disabled: process.env.NODE_ENV !== 'production',
  })
  runDaangnJobPostingCralwer() {
    return this.jobPostingCralwerQueue.add('crawl-job-postings', {
      target: 'daangn',
    });
  }

  @Cron('*/10 * * * *', {
    disabled: process.env.NODE_ENV !== 'production',
  })
  runYanoljaJobPostingCralwer() {
    return this.jobPostingCralwerQueue.add('crawl-job-postings', {
      target: 'yanolja',
    });
  }
}
