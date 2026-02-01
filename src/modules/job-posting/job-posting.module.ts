import { Module } from '@nestjs/common';
import { JobPostingService } from './job-posting.service';
import { JobPostingController } from './job-posting.controller';
import { JobPostingRepository } from './job-posting.repository';
import { CrawlerModule } from '../crawler/crawler.module';

@Module({
  imports: [CrawlerModule],
  controllers: [JobPostingController],
  providers: [JobPostingService, JobPostingRepository],
})
export class JobPostingModule {}
