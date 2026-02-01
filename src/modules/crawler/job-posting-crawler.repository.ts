import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ITossJobPostingParsed } from './executors/toss-job-posting/type';
import { IDaangnJobPostingParsed } from './executors/daangn-job-posting/type';
import { IYanoljaJobPostingParsed } from './executors/yanolja-job-posting/type';

@Injectable()
export class JobPostingCrawlerRepository {
  constructor(private readonly prisma: PrismaService) {}

  async saveYanoljaJobPostings(data: IYanoljaJobPostingParsed[]): Promise<{
    count: number;
    success: boolean;
  }> {
    return this.prisma.$transaction(async (tx) => {
      const company = await tx.company.upsert({
        where: { name: '야놀자' },
        update: {},
        create: {
          name: '야놀자',
          location: '서울',
        },
      });

      await tx.jobPosting.deleteMany({
        where: {
          companyId: company.id,
        },
      });

      const bulkData = data.map((item) => ({
        title: item.title,
        companyId: company.id,
        originalUrl: item.originalUrl,
      }));

      const jobPostings = await tx.jobPosting.createMany({
        data: bulkData,
      });

      return {
        success: true,
        count: jobPostings.count,
      };
    });
  }

  async saveTossJobPostings(data: ITossJobPostingParsed[]): Promise<{
    count: number;
    success: boolean;
  }> {
    return this.prisma.$transaction(async (tx) => {
      const company = await tx.company.upsert({
        where: { name: '토스' },
        update: {},
        create: {
          name: '토스',
          location: '서울',
        },
      });

      await tx.jobPosting.deleteMany({
        where: {
          companyId: company.id,
        },
      });

      const bulkData = data.map((item) => ({
        title: item.title,
        companyId: company.id,
        originalUrl: item.originalUrl,
      }));

      const jobPostings = await tx.jobPosting.createMany({
        data: bulkData,
      });

      return {
        success: true,
        count: jobPostings.count,
      };
    });
  }

  async saveDaangnJobPostings(data: IDaangnJobPostingParsed[]): Promise<{
    count: number;
    success: boolean;
  }> {
    return this.prisma.$transaction(async (tx) => {
      const company = await tx.company.upsert({
        where: { name: '당근' },
        update: {},
        create: {
          name: '당근',
          location: '서울',
        },
      });

      await tx.jobPosting.deleteMany({
        where: {
          companyId: company.id,
        },
      });

      const bulkData = data.map((item) => ({
        title: item.title,
        companyId: company.id,
        originalUrl: item.originalUrl,
      }));

      const jobPostings = await tx.jobPosting.createMany({
        data: bulkData,
      });

      return {
        success: true,
        count: jobPostings.count,
      };
    });
  }
}
