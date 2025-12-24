import { BuildToolType } from './project';

/**
 * 빌드 도구 인터페이스
 */
export interface BuildTool {
  id: BuildToolType;
  name: string;
  description: string;
}

/**
 * 사용 가능한 빌드 도구 목록
 */
export const BUILD_TOOLS: BuildTool[] = [
  {
    id: 'maven',
    name: 'Maven',
    description: 'Apache Maven 빌드 도구',
  },
  {
    id: 'gradle-groovy',
    name: 'Gradle (Groovy)',
    description: 'Gradle with Groovy DSL',
  },
  {
    id: 'gradle-kotlin',
    name: 'Gradle (Kotlin)',
    description: 'Gradle with Kotlin DSL',
  },
];
