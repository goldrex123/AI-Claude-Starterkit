/**
 * 프로젝트 설정 인터페이스
 */
export interface ProjectConfig {
  // 프로젝트 메타데이터
  group: string;
  artifact: string;
  name: string;
  description: string;
  packageName: string;

  // 빌드 설정
  buildTool: BuildToolType;
  springBootVersion: string;
  javaVersion: JavaVersion;
  packaging: PackagingType;

  // 의존성
  dependencies: string[];
}

/**
 * 빌드 도구 타입
 */
export type BuildToolType = 'maven' | 'gradle-groovy' | 'gradle-kotlin';

/**
 * Java 버전 타입
 */
export type JavaVersion = '17' | '21';

/**
 * 패키징 타입
 */
export type PackagingType = 'jar' | 'war';

/**
 * 기본 프로젝트 설정
 */
export const defaultProjectConfig: ProjectConfig = {
  group: 'com.example',
  artifact: 'demo',
  name: 'Demo',
  description: 'Demo project for Spring Boot',
  packageName: 'com.example.demo',
  buildTool: 'maven',
  springBootVersion: '3.2.1',
  javaVersion: '21',
  packaging: 'jar',
  dependencies: [],
};
