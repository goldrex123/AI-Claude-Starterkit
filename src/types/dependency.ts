/**
 * 의존성 카테고리 타입
 */
export type DependencyCategory =
  | 'web'
  | 'sql'
  | 'nosql'
  | 'messaging'
  | 'security'
  | 'cloud'
  | 'developer-tools'
  | 'testing'
  | 'ops';

/**
 * 의존성 인터페이스
 */
export interface Dependency {
  id: string;
  name: string;
  description: string;
  category: DependencyCategory;
  groupId: string;
  artifactId: string;
}

/**
 * 의존성 그룹 인터페이스 (카테고리별로 그룹화)
 */
export interface DependencyGroup {
  category: DependencyCategory;
  label: string;
  dependencies: Dependency[];
}

/**
 * 카테고리 레이블 맵
 */
export const CATEGORY_LABELS: Record<DependencyCategory, string> = {
  web: 'Web',
  sql: 'SQL',
  nosql: 'NoSQL',
  messaging: 'Messaging',
  security: 'Security',
  cloud: 'Cloud',
  'developer-tools': 'Developer Tools',
  testing: 'Testing',
  ops: 'Ops',
};
