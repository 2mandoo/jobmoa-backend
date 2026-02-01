export interface ICrawlingStrategy<P = unknown, S = unknown> {
  getSource(): Promise<S>;
  parse(source: S): P;
}

export class CrawlerExecutor<P = unknown, S = unknown> {
  constructor(private readonly strategy: ICrawlingStrategy<P, S>) {}

  async execute(): Promise<P> {
    try {
      const source = await this.strategy.getSource();
      return this.strategy.parse(source);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`크롤링 실행 중 오류 발생: ${error.message}`);
      }

      throw error;
    }
  }
}
