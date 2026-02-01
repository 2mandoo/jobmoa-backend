import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { CompanyService } from './company.service';
import { Company } from '@prisma/client';
import { HttpCacheInterceptor } from 'src/interceptors/http-cache.interceptor';
import { CacheTTL } from '@nestjs/cache-manager';

export interface ICompanyController {
  findAll(): Promise<Company[]>;
}

@Controller('companies')
@UseInterceptors(HttpCacheInterceptor)
@CacheTTL(1000 * 60 * 60)
export class CompanyController implements ICompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get()
  findAll() {
    return this.companyService.findAll();
  }
}
