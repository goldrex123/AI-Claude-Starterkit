import { JavaVersion } from '@/types/project';

/**
 * Java 버전 정보
 */
export interface JavaVersionInfo {
  version: JavaVersion;
  label: string;
}

/**
 * 지원하는 Java 버전 목록
 */
export const JAVA_VERSIONS: JavaVersionInfo[] = [
  { version: '21', label: 'Java 21' },
  { version: '17', label: 'Java 17' },
];

/**
 * 기본 Java 버전
 */
export const DEFAULT_JAVA_VERSION: JavaVersion = '21';
