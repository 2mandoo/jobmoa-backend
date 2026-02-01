import { Injectable } from '@nestjs/common';
import { CreateJobPostingDto } from './dto/create-job-posting.dto';
import { UpdateJobPostingDto } from './dto/update-job-posting.dto';
import { JobPostingRepository } from './job-posting.repository';

@Injectable()
export class JobPostingService {
  constructor(private readonly jobPostingRepository: JobPostingRepository) {}

  create(createJobPostingDto: CreateJobPostingDto) {
    return this.jobPostingRepository.create(createJobPostingDto);
  }

  findAll() {
    return this.jobPostingRepository.findAll();
  }

  searchJopPosting(title?: string, companyId?: string) {
    return this.jobPostingRepository.searchJopPosting(title, companyId);
  }

  getUpdatedDate() {
    return this.jobPostingRepository.getUpdatedDate();
  }

  findOne(id: string) {
    return this.jobPostingRepository.findOne(id);
  }

  update(id: string, updateJobPostingDto: UpdateJobPostingDto) {
    return this.jobPostingRepository.update(id, updateJobPostingDto);
  }

  remove(id: string) {
    return this.jobPostingRepository.remove(id);
  }

  createMany(createJobPostingDtos: CreateJobPostingDto[]) {
    return this.jobPostingRepository.createMany(createJobPostingDtos);
  }
}
