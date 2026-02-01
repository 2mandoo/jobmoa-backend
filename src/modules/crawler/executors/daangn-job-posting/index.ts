import { ICrawlingStrategy } from '../crawler-executor';
import { IDaangnJobPostingSource, IDaangnJobPostingParsed } from './type';
import { HttpService } from '@nestjs/axios';

export class DaangnJobPostingCrawlerStrategy
  implements
    ICrawlingStrategy<IDaangnJobPostingParsed[], IDaangnJobPostingSource>
{
  constructor(private readonly httpService: HttpService) {}

  async getSource(): Promise<IDaangnJobPostingSource> {
    const { data } =
      await this.httpService.axiosRef.get<IDaangnJobPostingSource>(
        'https://about.daangn.com/page-data/jobs/page-data.json',
      );

    return data;
  }

  parse(data: IDaangnJobPostingSource): IDaangnJobPostingParsed[] {
    const jobs = data.result.data.allDepartmentFilteredJobPost.nodes;

    return jobs.map((job) => ({
      title: job.title,
      originalUrl: job.absoluteUrl,
    }));
  }
}
