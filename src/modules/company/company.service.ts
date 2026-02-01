import { Injectable } from '@nestjs/common';
import { CompanyRepository } from './company.repository';
import { FindOrCreateCompanyDto } from './dto/find-or-create-company.dto';
import { Company } from '@prisma/client';

export interface ICompanyService {
  findAll(): Promise<Company[]>;
  findByName(name: string): Promise<Company | null>;
  findOrCreate(data: FindOrCreateCompanyDto): Promise<Company>;
}

@Injectable()
export class CompanyService implements ICompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  findAll() {
    return this.companyRepository.findAll();
  }

  findByName(name: string) {
    return this.companyRepository.findByName(name);
  }

  findOrCreate(data: FindOrCreateCompanyDto) {
    return this.companyRepository.findOrCreate(data);
  }
}
