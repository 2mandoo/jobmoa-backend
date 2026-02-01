import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  //UseInterceptors,
  NotFoundException,
} from '@nestjs/common';
import { JobPostingService } from './job-posting.service';
import { CrawlerService } from '../crawler/crawler.service';
import { CreateJobPostingDto } from './dto/create-job-posting.dto';
import { UpdateJobPostingDto } from './dto/update-job-posting.dto';
//import { HttpCacheInterceptor } from '../../interceptors/http-cache.interceptor';
//import { CacheTTL } from '@nestjs/cache-manager';

@Controller('job-postings')
// @UseInterceptors(HttpCacheInterceptor)
// @CacheTTL(1000 * 60 * 60)
export class JobPostingController {
  constructor(
    private readonly jobPostingService: JobPostingService,
    private readonly crawlerService: CrawlerService,
  ) {}

  @Post()
  create(@Body() createJobPostingDto: CreateJobPostingDto) {
    return this.jobPostingService.create(createJobPostingDto);
  }

  @Get()
  findAll() {
    return this.jobPostingService.findAll();
  }

  @Get('yanolja-crawling-test')
  yanoljaCrawlingTest() {
    return this.crawlerService.runYanoljaJobPostingCralwer();
  }

  @Get('search')
  searchJopPosting(
    @Query('title') title?: string,
    @Query('id') companyId?: string,
  ) {
    return this.jobPostingService.searchJopPosting(title, companyId);
  }

  @Get('updated-date')
  async getUpdatedDate() {
    const result = await this.jobPostingService.getUpdatedDate();
    if (result === null) {
      throw new NotFoundException();
    }
    return { updatedDate: result.createdAt };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.jobPostingService.findOne(id);

    if (result === null) {
      throw new NotFoundException();
    }

    return result;
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateJobPostingDto: UpdateJobPostingDto,
  ) {
    return this.jobPostingService.update(id, updateJobPostingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.jobPostingService.remove(id);
  }
}
