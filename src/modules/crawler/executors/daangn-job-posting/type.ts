import * as dayjs from 'dayjs';

export interface IDaangnJobPostingSource {
  componentChunkName: string;
  path: string;
  result: {
    data: {
      site: {
        siteMetadata: {
          locale: string;
        };
      };
      allDepartmentFilteredJobPost: {
        nodes: Array<{
          id: string;
          ghId: string;
          externalUrl: string | null;
          order: number;
          departments: Array<{
            id: string;
          }>;
          employmentType: 'FULL_TIME' | 'CONTRACTOR' | 'INTERN';
          title: string;
          chapter: string;
          corporate: 'KARROT_MARKET' | 'KARROT_PAY';
          priorExperience: 'YES' | 'WHATEVER';
          tags: string[];
          absoluteUrl: string;
        }>;
      };
      allJobDepartment: {
        nodes: Array<{
          id: string;
          name: string;
          slug: string;
          jobPosts: Array<{
            id: string;
            corporate: 'KARROT_MARKET' | 'KARROT_PAY';
          }>;
        }>;
      };
      allJobPost: {
        totalCount: number;
        nodes: Array<{
          corporate: 'KARROT_MARKET' | 'KARROT_PAY';
        }>;
      };
    };
    pageContext: {
      locale: string;
      navigationId: string;
      departmentId: string;
    };
  };
  staticQueryHashes: string[];
  slicesMap: Record<string, unknown>;
}

export interface IDaangnJobPostingParsed {
  title: string;
  originalUrl: string;
}
