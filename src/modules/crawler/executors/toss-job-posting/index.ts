import { ICrawlingStrategy } from '../crawler-executor';
import { ITossJobPostingParsed, ITossJobPostingSource } from './type';
import { HttpService } from '@nestjs/axios';

export class TossJobPostingCrawlerStrategy
  implements ICrawlingStrategy<ITossJobPostingParsed[], ITossJobPostingSource>
{
  constructor(private readonly httpService: HttpService) {}

  async getSource(): Promise<ITossJobPostingSource> {
    const { data } = await this.httpService.axiosRef.get<ITossJobPostingSource>(
      'https://api-public.toss.im/api/v3/ipd-eggnog/career/job-groups',
    );
    return data;
  }

  parse(data: ITossJobPostingSource): ITossJobPostingParsed[] {
    return data.success.map((item) => ({
      title: item.title,
      originalUrl: item.primary_job.absolute_url,
    }));
  }
}
