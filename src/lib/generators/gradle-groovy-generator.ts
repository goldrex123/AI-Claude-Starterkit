import { ProjectConfig } from '@/types/project';
import { getDependencyById } from '@/data/dependencies';
import { createBaseStructure, ProjectFiles } from './file-structure';

/**
 * Gradle (Groovy) 프로젝트 생성
 */
export function generateGradleGroovyProject(config: ProjectConfig): ProjectFiles {
  const files = createBaseStructure(config);

  // build.gradle 생성
  files.set('build.gradle', generateBuildGradle(config));

  // settings.gradle 생성
  files.set('settings.gradle', generateSettingsGradle(config));

  // Gradle Wrapper 파일들
  files.set('gradlew', getGradleWrapper());
  files.set('gradlew.bat', getGradleWrapperBat());
  files.set('gradle/wrapper/gradle-wrapper.properties', getGradleWrapperProperties());

  return files;
}

/**
 * build.gradle 생성
 */
function generateBuildGradle(config: ProjectConfig): string {
  return `plugins {
\tid 'java'
\tid 'org.springframework.boot' version '${config.springBootVersion}'
\tid 'io.spring.dependency-management' version '1.1.4'
}

group = '${config.group}'
version = '0.0.1-SNAPSHOT'

java {
\tsourceCompatibility = '${config.javaVersion}'
}

${generateLombokConfiguration(config)}

repositories {
\tmavenCentral()
}

dependencies {
${generateDependencies(config)}
}

tasks.named('test') {
\tuseJUnitPlatform()
}
`;
}

/**
 * settings.gradle 생성
 */
function generateSettingsGradle(config: ProjectConfig): string {
  return `rootProject.name = '${config.artifact}'
`;
}

/**
 * Dependencies 섹션 생성
 */
function generateDependencies(config: ProjectConfig): string {
  const lines: string[] = [];

  // 선택된 의존성들
  for (const depId of config.dependencies) {
    const dep = getDependencyById(depId);
    if (dep) {
      if (dep.id === 'lombok') {
        lines.push(`\tcompileOnly '${dep.groupId}:${dep.artifactId}'`);
        lines.push(`\tannotationProcessor '${dep.groupId}:${dep.artifactId}'`);
      } else if (dep.id === 'configuration-processor') {
        lines.push(`\tannotationProcessor '${dep.groupId}:${dep.artifactId}'`);
      } else if (dep.id === 'devtools') {
        lines.push(`\tdevelopmentOnly '${dep.groupId}:${dep.artifactId}'`);
      } else {
        lines.push(`\timplementation '${dep.groupId}:${dep.artifactId}'`);
      }
    }
  }

  // Spring Boot Test는 기본 포함
  if (!config.dependencies.includes('test')) {
    lines.push('\ttestImplementation \'org.springframework.boot:spring-boot-starter-test\'');
  }

  return lines.join('\n');
}

/**
 * Lombok 설정
 */
function generateLombokConfiguration(config: ProjectConfig): string {
  if (config.dependencies.includes('lombok')) {
    return `configurations {
\tcompileOnly {
\t\textendsFrom annotationProcessor
\t}
}
`;
  }
  return '';
}

/**
 * Gradle Wrapper 스크립트 (Unix/Linux/Mac)
 */
function getGradleWrapper(): string {
  return `#!/bin/sh
# Gradle Wrapper script

exec gradle "$@"
`;
}

/**
 * Gradle Wrapper 스크립트 (Windows)
 */
function getGradleWrapperBat(): string {
  return `@REM Gradle Wrapper script for Windows

@echo off
gradle %*
`;
}

/**
 * Gradle Wrapper 속성 파일
 */
function getGradleWrapperProperties(): string {
  return `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.5-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`;
}
