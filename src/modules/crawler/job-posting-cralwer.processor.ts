import { Inject, Injectable } from '@nestjs/common';
import { IDaangnJobPostingParsed } from './executors/daangn-job-posting/type';
import { CrawlerExecutor } from './executors/crawler-executor';
import {
  DAANGN_JOB_POSTING_CRALWER,
  TOSS_JOB_POSTING_CRALWER,
  YANOLJA_JOB_POSTING_CRALWER,
} from './constants';
import { JobPostingCrawlerRepository } from './job-posting-crawler.repository';
import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { ITossJobPostingParsed } from './executors/toss-job-posting/type';
import { IYanoljaJobPostingParsed } from './executors/yanolja-job-posting/type';
import { QUEUE_NAME } from '../queue/queue.constant';

@Injectable()
@Processor(QUEUE_NAME.JOB_POSTING_CRAWLER, {
  concurrency: 1,
  limiter: {
    max: 1,
    duration: 1000 * 10,
  },
})
export class JobPostingCralwerProcessor extends WorkerHost {
  constructor(
    @Inject(DAANGN_JOB_POSTING_CRALWER)
    private readonly daangnJobPostingCralwer: CrawlerExecutor<
      IDaangnJobPostingParsed[]
    >,
    @Inject(TOSS_JOB_POSTING_CRALWER)
    private readonly tossJobPostingCralwer: CrawlerExecutor<
      ITossJobPostingParsed[]
    >,
    @Inject(YANOLJA_JOB_POSTING_CRALWER)
    private readonly yanoljaJobPostingCralwer: CrawlerExecutor<
      IYanoljaJobPostingParsed[]
    >,
    private readonly jobPostingCrawlerRepository: JobPostingCrawlerRepository,
  ) {
    super();
  }

  async process(job: Job<{ target: 'daangn' | 'toss' | 'yanolja' }>) {
    if (job.data.target === 'daangn') {
      const postings = await this.daangnJobPostingCralwer.execute();
      return this.jobPostingCrawlerRepository.saveDaangnJobPostings(postings);
    }

    if (job.data.target === 'toss') {
      const postings = await this.tossJobPostingCralwer.execute();
      return this.jobPostingCrawlerRepository.saveTossJobPostings(postings);
    }

    if (job.data.target === 'yanolja') {
      const postings = await this.yanoljaJobPostingCralwer.execute();
      return this.jobPostingCrawlerRepository.saveYanoljaJobPostings(postings);
    }

    throw new Error('Invalid target');
  }

  @OnWorkerEvent('active')
  onActive(job: Job<{ target: 'daangn' | 'toss' | 'yanolja' }>) {
    console.info(
      `[JobPostingCrawler] Job ${job.id} has started processing. (target: ${job.data.target})`,
    );
  }

  @OnWorkerEvent('completed')
  onCompleted(
    job: Job<{ target: 'daangn' | 'toss' | 'yanolja' }>,
    result: unknown,
  ) {
    console.info(
      `[JobPostingCrawler] Job ${job.id} has completed processing. (target: ${job.data.target})`,
      { result },
    );
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job<{ target: 'daangn' | 'toss' | 'yanolja' }>, error: Error) {
    console.error(
      `[JobPostingCrawler] Job ${job.id} has failed processing. (target: ${job.data.target})`,
      { error },
    );
  }
}
