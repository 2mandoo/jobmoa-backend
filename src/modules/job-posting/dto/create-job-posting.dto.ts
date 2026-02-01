import { Transform } from 'class-transformer';
import { IsDate, IsOptional, IsString } from 'class-validator';

export class CreateJobPostingDto {
  @IsString()
  companyId: string;

  @IsString()
  title: string;

  @IsOptional()
  @IsDate()
  @Transform(({ value }: { value: string }) => new Date(value))
  postedDate?: Date;

  @IsOptional()
  @IsDate()
  @Transform(({ value }: { value: string }) => new Date(value))
  deadline?: Date;

  @IsString()
  originalUrl: string;
}
