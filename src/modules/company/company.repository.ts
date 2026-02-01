import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Company, Prisma } from '@prisma/client';

export interface ICompanyRepository {
  findAll(): Promise<Company[]>;
  findByName(name: string): Promise<Company | null>;
  findOrCreate(data: Prisma.CompanyCreateInput): Promise<Company>;
}

@Injectable()
export class CompanyRepository implements ICompanyRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.company.findMany();
  }

  async findByName(name: string) {
    return this.prisma.company.findUnique({
      where: {
        name,
      },
    });
  }

  async findOrCreate(data: Prisma.CompanyCreateInput) {
    return this.prisma.company.upsert({
      where: { name: data.name },
      update: {},
      create: data,
    });
  }
}
