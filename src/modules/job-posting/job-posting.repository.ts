import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobPostingDto } from './dto/create-job-posting.dto';
import { UpdateJobPostingDto } from './dto/update-job-posting.dto';

@Injectable()
export class JobPostingRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(createJobPostingDto: CreateJobPostingDto) {
    return this.prisma.jobPosting.create({
      data: createJobPostingDto,
    });
  }

  findAll() {
    return this.prisma.jobPosting.findMany();
  }

  searchJopPosting(title?: string, companyId?: string) {
    return this.prisma.jobPosting.findMany({
      where: {
        AND: [
          title ? { title: { contains: title } } : {},
          companyId ? { companyId } : {},
        ],
      },
      include: {
        company: true,
      },
    });
  }

  getUpdatedDate() {
    return this.prisma.jobPosting.findFirst({
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        createdAt: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.jobPosting.findUnique({
      where: {
        id: id,
      },
    });
  }

  update(id: string, updateJobPostingDto: UpdateJobPostingDto) {
    return this.prisma.jobPosting.update({
      where: {
        id: id,
      },
      data: updateJobPostingDto,
    });
  }

  remove(id: string) {
    return this.prisma.jobPosting.delete({
      where: {
        id: id,
      },
    });
  }

  createMany(createJobPostingDtos: CreateJobPostingDto[]) {
    return this.prisma.jobPosting.createMany({
      data: createJobPostingDtos,
    });
  }
}
