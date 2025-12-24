/**
 * Spring Boot 버전 정보
 */
export interface SpringBootVersion {
  version: string;
  label: string;
  snapshot?: boolean;
}

/**
 * 지원하는 Spring Boot 버전 목록
 */
export const SPRING_BOOT_VERSIONS: SpringBootVersion[] = [
  { version: '3.4.1', label: '3.4.1' },
  { version: '3.4.0', label: '3.4.0' },
  { version: '3.3.7', label: '3.3.7' },
  { version: '3.3.6', label: '3.3.6' },
  { version: '3.3.5', label: '3.3.5' },
  { version: '3.2.12', label: '3.2.12' },
  { version: '3.2.11', label: '3.2.11' },
  { version: '3.2.10', label: '3.2.10' },
];

/**
 * 기본 Spring Boot 버전
 */
export const DEFAULT_SPRING_BOOT_VERSION = '3.4.1';
