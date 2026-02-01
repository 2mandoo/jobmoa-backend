import { ICrawlingStrategy } from '../crawler-executor';
import { IYanoljaobPostingSource, IYanoljaJobPostingParsed } from './type';
import * as cheerio from 'cheerio';
import { HttpService } from '@nestjs/axios';
import * as puppeteer from 'puppeteer';

export class YanoljaJobPostingCrawlerStrategy
  implements
    ICrawlingStrategy<IYanoljaJobPostingParsed[], IYanoljaobPostingSource>
{
  private readonly BASE_URL = 'https://careers.yanolja.co/home';

  constructor(private readonly httpService: HttpService) {}

  async getSource(): Promise<IYanoljaobPostingSource> {
    const browser = await puppeteer.launch({
      headless: true, // 호환성 문제로 true로 변경
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
      const page = await browser.newPage();
      await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      ); // 크롤러 탐지 방지를 위해 User-Agent 설정
      await page.goto(this.BASE_URL, {
        waitUntil: 'networkidle2', // SPA 페이지에서 JS가 다 실행될 때까지 대기
        timeout: 20000,
      });

      const html = await page.content();
      return html;
    } catch (err) {
      throw new Error('크롤링 실행 중 오류 발생: ' + err);
    } finally {
      await browser.close();
    }
  }

  parse(data: IYanoljaobPostingSource): IYanoljaJobPostingParsed[] {
    const $ = cheerio.load(data);

    // /o/숫자 패턴이 포함된 링크만 선택
    const $jobLinks = $('a').filter((_, el) => {
      const href = $(el).attr('href') || '';
      return /\/o\/\d+/.test(href);
    });

    return $jobLinks
      .map((_, el) => {
        const $el = $(el);
        const title = $el.text().trim();
        const href = $el.attr('href') || '';
        const originalUrl = href ? `https://careers.yanolja.co${href}` : '';

        return {
          title,
          originalUrl,
        };
      })
      .toArray();
  }
}
