import { PackagingType } from '@/types/project';

/**
 * 패키징 옵션
 */
export interface PackagingOption {
  value: PackagingType;
  label: string;
  description: string;
}

export const PACKAGING_OPTIONS: PackagingOption[] = [
  {
    value: 'jar',
    label: 'Jar',
    description: '독립 실행 가능한 JAR 파일',
  },
  {
    value: 'war',
    label: 'War',
    description: '웹 애플리케이션 아카이브 (WAR 파일)',
  },
];

/**
 * 기본 패키징 타입
 */
export const DEFAULT_PACKAGING: PackagingType = 'jar';
