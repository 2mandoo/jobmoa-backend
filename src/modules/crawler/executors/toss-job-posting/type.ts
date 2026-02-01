export interface ITossJobPostingSource {
  resultType: string;
  error: null;
  success: Success[];
}

export interface ITossJobPostingParsed {
  title: string;
  originalUrl: string;
}

export interface Source {
  resultType: string;
  error: null;
  success: Success[];
}

export interface Success {
  id: number;
  title: string;
  primary_job: Job;
  jobs: Job[];
}

export interface Job {
  absolute_url: string;
  data_compliance: DataCompliance[];
  internal_job_id: number | null;
  location: Location;
  metadata: Metadatum[];
  id: number;
  updated_at: Date;
  requisition_id: null | string;
  title: string;
  company_name: CompanyName;
  education?: string;
}

export enum CompanyName {
  Toss = 'Toss',
}

export interface DataCompliance {
  type: Type;
  requires_consent: boolean;
  requires_processing_consent: boolean;
  requires_retention_consent: boolean;
  retention_period: null;
  demographic_data_consent_applies: boolean;
}

export enum Type {
  Gdpr = 'gdpr',
}

export interface Location {
  name: Name;
}

export enum Name {
  Gwangju = 'Gwangju',
  NameSeoul = 'seoul',
  Seoul = 'Seoul',
  대전인천 = '대전, 인천',
  서울 = '서울',
}

export interface Metadatum {
  id: number;
  name: string;
  value: ValueElement[] | boolean | null | string;
  value_type: ValueType;
}

export enum ValueElement {
  토스 = '토스',
  토스뱅크 = '토스뱅크',
  토스페이먼츠 = '토스페이먼츠',
  토스플레이스 = '토스플레이스',
}

export enum ValueType {
  Date = 'date',
  LongText = 'long_text',
  MultiSelect = 'multi_select',
  ShortText = 'short_text',
  SingleSelect = 'single_select',
  YesNo = 'yes_no',
}
