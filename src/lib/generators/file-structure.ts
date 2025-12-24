import { ProjectConfig } from '@/types/project';
import { getDependencyById } from '@/data/dependencies';

/**
 * 프로젝트 파일 맵 타입
 */
export type ProjectFiles = Map<string, string>;

/**
 * 클래스명 첫 글자 대문자화
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * 패키지 경로 생성
 */
function getPackagePath(packageName: string): string {
  return packageName.replace(/\./g, '/');
}

/**
 * 기본 파일 구조 생성
 */
export function createBaseStructure(config: ProjectConfig): ProjectFiles {
  const files: ProjectFiles = new Map();
  const packagePath = getPackagePath(config.packageName);
  const className = capitalize(config.artifact.replace(/-/g, ''));

  // 메인 애플리케이션 클래스
  files.set(
    `src/main/java/${packagePath}/${className}Application.java`,
    generateMainApplicationClass(config, className)
  );

  // application.properties
  files.set(
    'src/main/resources/application.properties',
    generateApplicationProperties(config)
  );

  // 테스트 클래스
  files.set(
    `src/test/java/${packagePath}/${className}ApplicationTests.java`,
    generateTestClass(config, className)
  );

  // README.md
  files.set('README.md', generateReadme(config));

  // .gitignore
  files.set('.gitignore', generateGitignore(config.buildTool));

  return files;
}

/**
 * 메인 애플리케이션 클래스 생성
 */
function generateMainApplicationClass(config: ProjectConfig, className: string): string {
  return `package ${config.packageName};

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ${className}Application {

\tpublic static void main(String[] args) {
\t\tSpringApplication.run(${className}Application.class, args);
\t}

}
`;
}

/**
 * application.properties 생성
 */
function generateApplicationProperties(config: ProjectConfig): string {
  const lines: string[] = [];

  lines.push('# Application name');
  lines.push(`spring.application.name=${config.artifact}`);
  lines.push('');

  // 데이터베이스 관련 의존성이 있는 경우
  const hasDatabaseDep = config.dependencies.some((depId) => {
    const dep = getDependencyById(depId);
    return dep && (dep.category === 'sql' || dep.category === 'nosql');
  });

  if (hasDatabaseDep) {
    lines.push('# Database Configuration');
    lines.push('# spring.datasource.url=jdbc:mysql://localhost:3306/db_name');
    lines.push('# spring.datasource.username=root');
    lines.push('# spring.datasource.password=password');
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * 테스트 클래스 생성
 */
function generateTestClass(config: ProjectConfig, className: string): string {
  return `package ${config.packageName};

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class ${className}ApplicationTests {

\t@Test
\tvoid contextLoads() {
\t}

}
`;
}

/**
 * README.md 생성
 */
function generateReadme(config: ProjectConfig): string {
  return `# ${config.name}

${config.description}

## 빌드 및 실행

### ${config.buildTool === 'maven' ? 'Maven' : 'Gradle'}

${config.buildTool === 'maven'
  ? `\`\`\`bash
./mvnw spring-boot:run
\`\`\``
  : `\`\`\`bash
./gradlew bootRun
\`\`\``
}

## 프로젝트 정보

- **Group**: ${config.group}
- **Artifact**: ${config.artifact}
- **Spring Boot**: ${config.springBootVersion}
- **Java**: ${config.javaVersion}
- **Packaging**: ${config.packaging}

## 의존성

${config.dependencies.map((depId) => {
  const dep = getDependencyById(depId);
  return dep ? `- ${dep.name}` : '';
}).join('\n')}

---

생성 도구: [Spring Boot Starter Kit](https://github.com/yourusername/spring-boot-starter-kit)
`;
}

/**
 * .gitignore 생성
 */
function generateGitignore(buildTool: string): string {
  const common = `HELP.md
target/
!.mvn/wrapper/maven-wrapper.jar
!**/src/main/**/target/
!**/src/test/**/target/

### STS ###
.apt_generated
.classpath
.factorypath
.project
.settings
.springBeans
.sts4-cache

### IntelliJ IDEA ###
.idea
*.iws
*.iml
*.ipr

### NetBeans ###
/nbproject/private/
/nbbuild/
/dist/
/nbdist/
/.nb-gradle/
build/
!**/src/main/**/build/
!**/src/test/**/build/

### VS Code ###
.vscode/
`;

  if (buildTool.startsWith('gradle')) {
    return `.gradle
${common}`;
  }

  return common;
}
