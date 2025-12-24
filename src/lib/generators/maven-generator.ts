import { ProjectConfig } from '@/types/project';
import { getDependencyById } from '@/data/dependencies';
import { createBaseStructure, ProjectFiles } from './file-structure';

/**
 * Maven 프로젝트 생성
 */
export function generateMavenProject(config: ProjectConfig): ProjectFiles {
  const files = createBaseStructure(config);

  // pom.xml 생성
  files.set('pom.xml', generatePomXml(config));

  // Maven Wrapper 파일들
  files.set('mvnw', getMavenWrapper());
  files.set('mvnw.cmd', getMavenWrapperCmd());
  files.set('.mvn/wrapper/maven-wrapper.properties', getMavenWrapperProperties());

  return files;
}

/**
 * pom.xml 생성
 */
function generatePomXml(config: ProjectConfig): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
         https://maven.apache.org/xsd/maven-4.0.0.xsd">
\t<modelVersion>4.0.0</modelVersion>

\t<parent>
\t\t<groupId>org.springframework.boot</groupId>
\t\t<artifactId>spring-boot-starter-parent</artifactId>
\t\t<version>${config.springBootVersion}</version>
\t\t<relativePath/> <!-- lookup parent from repository -->
\t</parent>

\t<groupId>${config.group}</groupId>
\t<artifactId>${config.artifact}</artifactId>
\t<version>0.0.1-SNAPSHOT</version>
\t<packaging>${config.packaging}</packaging>

\t<name>${config.name}</name>
\t<description>${config.description}</description>

\t<properties>
\t\t<java.version>${config.javaVersion}</java.version>
\t</properties>

\t<dependencies>
${generateDependenciesXml(config)}
\t</dependencies>

\t<build>
\t\t<plugins>
\t\t\t<plugin>
\t\t\t\t<groupId>org.springframework.boot</groupId>
\t\t\t\t<artifactId>spring-boot-maven-plugin</artifactId>
${generateLombokConfiguration(config)}
\t\t\t</plugin>
\t\t</plugins>
\t</build>

</project>
`;
}

/**
 * Dependencies 섹션 생성
 */
function generateDependenciesXml(config: ProjectConfig): string {
  const lines: string[] = [];

  // 선택된 의존성들
  for (const depId of config.dependencies) {
    const dep = getDependencyById(depId);
    if (dep) {
      lines.push('\t\t<dependency>');
      lines.push(`\t\t\t<groupId>${dep.groupId}</groupId>`);
      lines.push(`\t\t\t<artifactId>${dep.artifactId}</artifactId>`);
      lines.push('\t\t</dependency>');
    }
  }

  // Spring Boot Test는 기본 포함
  if (!config.dependencies.includes('test')) {
    lines.push('\t\t<dependency>');
    lines.push('\t\t\t<groupId>org.springframework.boot</groupId>');
    lines.push('\t\t\t<artifactId>spring-boot-starter-test</artifactId>');
    lines.push('\t\t\t<scope>test</scope>');
    lines.push('\t\t</dependency>');
  }

  return lines.join('\n');
}

/**
 * Lombok 설정 (Lombok이 선택된 경우)
 */
function generateLombokConfiguration(config: ProjectConfig): string {
  if (config.dependencies.includes('lombok')) {
    return `\t\t\t\t<configuration>
\t\t\t\t\t<excludes>
\t\t\t\t\t\t<exclude>
\t\t\t\t\t\t\t<groupId>org.projectlombok</groupId>
\t\t\t\t\t\t\t<artifactId>lombok</artifactId>
\t\t\t\t\t\t</exclude>
\t\t\t\t\t</excludes>
\t\t\t\t</configuration>`;
  }
  return '';
}

/**
 * Maven Wrapper 스크립트 (Unix/Linux/Mac)
 */
function getMavenWrapper(): string {
  return `#!/bin/sh
# Maven Wrapper script

exec mvn "$@"
`;
}

/**
 * Maven Wrapper 스크립트 (Windows)
 */
function getMavenWrapperCmd(): string {
  return `@REM Maven Wrapper script for Windows

@echo off
mvn %*
`;
}

/**
 * Maven Wrapper 속성 파일
 */
function getMavenWrapperProperties(): string {
  return `distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip
wrapperUrl=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar
`;
}
