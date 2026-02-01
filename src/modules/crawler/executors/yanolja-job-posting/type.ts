export interface IYanoljaJobPostingParsed {
  title: string;
  originalUrl: string;
}

// yanolja getSource return html string
export type IYanoljaobPostingSource = string;

export interface CareerBaseInfo {
  workspace: Workspace;
  brandColor: string;
  language: Language;
  locales: string[];
}

export interface Language {
  enabled: boolean;
  default?: string;
  text: TextClass;
  background: TextClass;
  shape: string;
  radius: Radius;
}

export interface TextClass {
  color: string;
  opacity: number;
  enabledBrandColor: boolean;
}

export interface Radius {
  type: ContainerSizeEnum;
  value: number;
}

export enum ContainerSizeEnum {
  Common = 'common',
  Custom = 'custom',
  Narrow = 'narrow',
}

export interface Workspace {
  id: number;
  name: Name;
  imageUrl: string;
}

export enum Name {
  강남구 = '강남구',
  야놀자 = '야놀자',
}

export interface PageProps {
  _nextI18Next: NextI18Next;
  host: string;
  subDomain: string;
  dehydratedState: PagePropsDehydratedState;
  workspaceId: number;
  pageId: string;
}

export interface NextI18Next {
  initialI18nStore: InitialI18NStore;
  initialLocale: string;
  ns: string[];
  userConfig: UserConfig;
}

export interface InitialI18NStore {
  ko: Ko;
}

export interface Ko {
  careerAccounts: { [key: string]: string };
  careerBlock: CareerBlock;
  careerJobDescription: CareerJobDescription;
}

export interface CareerBlock {
  검색: string;
  직군: string;
  구분: string;
  due_date까지: string;
  필터: string;
  초기화: string;
  일치하는_결과가_없습니다: string;
  경력사항: string;
  고용형태: string;
  적용: string;
  경력: string;
  신입: string;
  무관: string;
  정규직: string;
  계약직: string;
  인턴: string;
  프리랜서: string;
  병역특례: string;
  전체_직군: string;
  마감일_dueDate까지: string;
  value_외: string;
  careerTo년: string;
  careerFrom년_이상: string;
  외: string;
}

export interface CareerJobDescription {
  공유하기: string;
  완료: string;
  공유_링크가_복사되었습니다: string;
  지원하기: string;
  채용_중인_공고: string;
  회사_홈페이지: string;
  원격근무: string;
  원격근무_가능: string;
  careerFrom_careerTo년: string;
  careerFrom년_이상: string;
  경력_careerFrom_careerTo년: string;
  경력_careerFrom년_이상: string;
  고용형태: string;
  직군: string;
  구분: string;
  경력: string;
  신입: string;
  무관: string;
  경력_무관: string;
  경력사항: string;
  마감기한: string;
  YYYY년_MM월_DD일: string;
  근무지: string;
  자세히_보기: string;
  부문: string;
  직무: string;
  지역: string;
  모집분야: string;
  전체_모집분야: string;
  모집분야가_orderType_순으로_표시됩니다: string;
  이어서_지원하기: string;
  정규직: string;
  계약직: string;
  인턴: string;
  프리랜서: string;
  병역특례: string;
}

export interface UserConfig {
  debug: boolean;
  i18n: I18N;
  localePath: string;
  reloadOnPrerender: boolean;
  defaultNS: string;
  default?: UserConfig;
}

export interface I18N {
  defaultLocale: string;
  locales: string[];
}

export interface PagePropsDehydratedState {
  mutations: any[];
  queries: PurpleQuery[];
}

export interface PurpleQuery {
  state: PurpleState;
  queryKey: Array<QueryKeyClass | string>;
  queryHash: string;
}

export interface QueryKeyClass {
  workspaceId: number;
  locale?: string;
  pageId?: string;
}

export interface PurpleState {
  data: Datum[] | PurpleData;
  dataUpdateCount: number;
  dataUpdatedAt: number;
  error: null;
  errorUpdateCount: number;
  errorUpdatedAt: number;
  fetchFailureCount: number;
  fetchFailureReason: null;
  fetchMeta: null;
  isInvalidated: boolean;
  status: string;
  fetchStatus: string;
}

export interface Datum {
  deploy: boolean;
  fixed: boolean;
  openingJobPosition: DatumOpeningJobPosition;
  title: string;
  openingId: number;
  place: null;
  placeId: null;
  openDate: Date | null;
  job: string;
  subsidiary: SubsidiaryEnum;
  employmentType: null;
  dueDate: null;
  detailPlace: null;
  group: Group;
  careerInfo: CareerInfo;
}

export interface CareerInfo {
  from: number;
  to: number | null;
  type: CareerEnum;
}

export enum CareerEnum {
  Experienced = 'EXPERIENCED',
  NotMatter = 'NOT_MATTER',
}

export interface Group {
  name: Name;
  imageUrl: string;
}

export interface DatumOpeningJobPosition {
  openingJobPositionSetting: OpeningJobPositionSetting;
  openingJobPositions: OpeningJobPositionElement[];
  openingJobPositionCount: number;
  fieldCount: number;
  occupationCount: number;
  jobCount: number;
  placeCount: number;
  careerCount: number;
  employmentCount: number;
}

export interface OpeningJobPositionSetting {
  id: number;
  maxPriority: number;
  openingId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
}

export interface OpeningJobPositionElement {
  id: number;
  openingId: number;
  field: null;
  occupation: OpeningJobPositionOccupation;
  job: null;
  place: OpeningJobPositionPlace;
  jobPositionPlace: JobPositionPlace;
  jobPositionField: null;
  jobPositionOccupation: JobPosition;
  jobPositionJob: null;
  jobPositionCareer: JobPositionCareer;
  jobPositionEmployment: JobPosition;
  migrationType: null | string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
}

export interface JobPositionCareer {
  id: number;
  careerFrom: number;
  careerTo: number | null;
  careerType: CareerEnum;
  openingJobPositionId: number;
  openingId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  representative: boolean;
}

export interface JobPosition {
  id: number;
  employmentType?: EmploymentEnum;
  openingJobPositionId: number;
  openingId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  representative: boolean;
  occupation?: string;
}

export enum EmploymentEnum {
  ContractWorker = 'CONTRACT_WORKER',
  FullTimeWorker = 'FULL_TIME_WORKER',
  InternWorker = 'INTERN_WORKER',
}

export interface JobPositionPlace {
  id: number;
  location: Name;
  googleMapId: null | string;
  place: string;
  detailPlace: null | string;
  workFromHome: boolean;
  openingJobPositionId: number;
  openingId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  representative: boolean;
}

export interface OpeningJobPositionOccupation {
  occupation: string;
}

export interface OpeningJobPositionPlace {
  location: Name;
  placeId: null | string;
  place: string;
  detailPlace: null | string;
  workFromHome: boolean;
}

export enum SubsidiaryEnum {
  야놀자 = '야놀자',
  야놀자에프앤비솔루션 = '야놀자에프앤비솔루션',
  야놀자클라우드고글로벌 = '야놀자클라우드고글로벌',
}

export interface PurpleData {
  brandColor?: string;
  design?: Design;
  browserTabName?: null;
  active?: boolean;
  headerScript?: string;
  metaTag?: MetaTag;
  customDomain?: string;
  customDomainStatus?: string;
  version?: string;
  page?: DataPage;
  success?: boolean;
  data?: FluffyData;
  message?: null;
  errorCode?: null;
}

export interface FluffyData {
  fields: any[];
  occupations: OccupationElement[];
  jobs: any[];
  places: PlaceElement[];
  careers: Career[];
  employments: EmploymentElement[];
  subsidiaries: SubsidiaryElement[];
}

export interface Career {
  career: CareerEnum;
}

export interface EmploymentElement {
  employment: EmploymentEnum;
}

export interface OccupationElement {
  occupation: string;
  enOccupation: null;
}

export interface PlaceElement {
  place: Name;
  enPlace: null;
}

export interface SubsidiaryElement {
  subsidiary: SubsidiaryEnum;
  enSubsidiary: null;
}

export interface Design {
  version: string;
  header: Header;
  footer: Footer;
  pages: PageElement[];
}

export interface Footer {
  companyName: Name;
  companyDetail: string;
  linkContents: LinkContent[];
  snsContents: any[];
  id: string;
}

export interface LinkContent {
  name: string;
  url: string;
  isBold: boolean;
}

export interface Header {
  id: string;
  companyName: string;
  logoUrl: string;
  language: Language;
  menus: Menu[];
  account: Language;
}

export interface Menu {
  id: string;
  name: string;
  link: Link;
  text: TextClass;
  background: TextClass;
  shape: string;
  radius: Radius;
  subMenus: any[];
}

export interface Link {
  type: string;
  pageId: string;
  isNewTab: boolean;
}

export interface PageElement {
  id: string;
  name: string;
  path: string;
  isHome: boolean;
  sections: PurpleSection[];
}

export interface PurpleSection {
  id: string;
  name: string;
  type: ContainerSizeEnum;
}

export interface MetaTag {
  basic: Basic;
  facebook: Basic;
  twitter: Basic;
}

export interface Basic {
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface DataPage {
  id: string;
  name: string;
  path: string;
  isHome: boolean;
  background: TextClass;
  containerSize: ContainerSizeEnum;
  sections: FluffySection[];
}

export interface FluffySection {
  id: string;
  type: ContainerSizeEnum;
  name: string;
  background: OverlayClass;
  overlay: OverlayClass;
  fullHeight: FullHeight;
  layouts: Layout[];
}

export interface OverlayClass {
  enabled: boolean;
  color: Color;
  opacity: number;
  file?: File | null;
  enabledBrandColor: boolean;
}

export enum Color {
  Eeeeee = '#EEEEEE',
  The000000 = '#000000',
}

export interface File {
  type: string;
  url: string;
}

export interface FullHeight {
  enabled: boolean;
  verticalAlign: string;
}

export interface Layout {
  id: string;
  verticalAlign: string;
  gap: Radius;
  columnsRatio: any[];
  columns: Column[];
  columnsMobileOrder: any[];
}

export interface Column {
  id: string;
  blocks: Block[];
  background: ColumnBackground;
}

export interface ColumnBackground {
  enabledBrandColor: boolean;
  enabled: boolean;
  color: Color;
  opacity: number;
  file: null;
  radius: Radius;
  blank: BackgroundBlank;
}

export interface BackgroundBlank {
  type: ContainerSizeEnum;
}

export interface Block {
  id: string;
  type: string;
  blank?: BlockBlank;
  size?: string;
  align?: string;
  content?: string;
  background?: ColumnBackground;
  listViewType?: string;
  line?: TextClass;
}

export interface BlockBlank {
  type: ContainerSizeEnum;
  value: ValueClass | number;
}

export interface ValueClass {
  type: ContainerSizeEnum;
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface Props {
  dehydratedState: PropsDehydratedState;
}

export interface PropsDehydratedState {
  mutations: any[];
  queries: FluffyQuery[];
}

export interface FluffyQuery {
  state: FluffyState;
  queryKey: string[];
  queryHash: string;
}

export interface FluffyState {
  data: CareerBaseInfo;
  dataUpdateCount: number;
  dataUpdatedAt: number;
  error: null;
  errorUpdateCount: number;
  errorUpdatedAt: number;
  fetchFailureCount: number;
  fetchFailureReason: null;
  fetchMeta: null;
  isInvalidated: boolean;
  status: string;
  fetchStatus: string;
}
