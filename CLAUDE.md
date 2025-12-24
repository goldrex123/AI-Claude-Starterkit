# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Spring Boot Starter Kit - Spring Boot 프로젝트를 생성하는 웹 기반 프로젝트 생성기 (Spring Initializr와 유사). Next.js 15 App Router, TypeScript로 구축되었으며, Maven 또는 Gradle 프로젝트가 포함된 ZIP 파일을 생성합니다.

## 명령어

```bash
# 개발
npm install              # 의존성 설치
npm run dev             # 개발 서버 실행 (http://localhost:3000)
npm run build           # 프로덕션 빌드
npm start               # 프로덕션 서버 시작
npm run lint            # ESLint 실행
```

## 핵심 아키텍처

### 데이터 흐름

1. **사용자 입력** → 폼 컴포넌트가 `ProjectConfig` 수집
2. **상태 관리** → `ProjectGenerator` (클라이언트)가 `useState`로 config 관리
3. **API 요청** → `ProjectConfig` JSON을 `/api/generate`에 POST
4. **프로젝트 생성** → 적절한 생성기가 `ProjectFiles` (Map<경로, 내용>) 생성
5. **ZIP 생성** → JSZip이 파일들을 압축 아카이브로 변환
6. **다운로드** → 브라우저가 ZIP 파일 다운로드

### 핵심 타입: ProjectConfig

애플리케이션 전체를 흐르는 중심 데이터 구조:

```typescript
interface ProjectConfig {
  // 메타데이터
  group: string;              // 예: "com.example"
  artifact: string;           // 예: "demo"
  name: string;
  description: string;
  packageName: string;        // group + artifact에서 자동 생성

  // 빌드 설정
  buildTool: 'maven' | 'gradle-groovy' | 'gradle-kotlin';
  springBootVersion: string;
  javaVersion: '17' | '21';
  packaging: 'jar' | 'war';

  // 의존성 (의존성 ID 배열)
  dependencies: string[];
}
```

### 생성기 패턴

각 빌드 도구는 자체 생성기를 가지며:
1. 공통 파일(Application.java, 테스트, README)을 위해 `createBaseStructure()` 호출
2. 빌드 도구별 파일 추가 (pom.xml, build.gradle, build.gradle.kts)
3. `ProjectFiles` (Map<string, string>) 반환

**생성기 위치:**
- `src/lib/generators/maven-generator.ts`
- `src/lib/generators/gradle-groovy-generator.ts`
- `src/lib/generators/gradle-kotlin-generator.ts`
- `src/lib/generators/file-structure.ts` (공통 기본 파일)

### 컴포넌트 아키텍처

**서버 컴포넌트:**
- `app/layout.tsx` - 루트 레이아웃
- `app/page.tsx` - 메인 페이지 (ProjectGenerator 렌더링)
- `components/header.tsx` - 정적 헤더

**클라이언트 컴포넌트 (`components/` 내):**
- `project-generator.tsx` - **상태 오케스트레이터**, 전체 ProjectConfig 관리
- `project-form/project-metadata.tsx` - Group, Artifact, Name 필드 (packageName 자동 생성)
- `project-form/build-tool-selector.tsx` - Maven/Gradle 선택
- `project-form/version-selector.tsx` - Spring Boot, Java, Packaging 선택
- `project-form/dependency-selector.tsx` - 검색 + 카테고리 필터 + 체크박스 리스트

**데이터 전용 모듈:**
- `src/data/dependencies.ts` - **의존성 카탈로그** (40+ Spring 의존성)
- `src/data/spring-boot-versions.ts` - 사용 가능한 Spring Boot 버전
- `src/data/java-versions.ts` - 사용 가능한 Java 버전

### TypeScript Strict Mode

- `tsconfig.json`에 `"strict": true` 설정
- **`any` 타입 절대 사용 금지**
- 모든 함수는 명시적 반환 타입 필수
- 경로 별칭: `@/*`는 `src/*`에 매핑

## 새 기능 추가하기

### 새 의존성 추가

`src/data/dependencies.ts` 파일 수정:

```typescript
{
  id: 'unique-id',
  name: '표시 이름',
  description: '간단한 설명',
  category: 'web' | 'sql' | 'nosql' | 'messaging' | 'security' | 'cloud' | 'developer-tools' | 'testing' | 'ops',
  groupId: 'org.springframework.boot',
  artifactId: 'spring-boot-starter-xxx',
}
```

의존성은 자동으로:
- UI에 표시됨 (검색 가능, 필터링 가능)
- 생성된 pom.xml/build.gradle 파일에 포함됨
- 생성된 README.md에 나열됨

### 새 Spring Boot 버전 추가

`src/data/spring-boot-versions.ts` 파일 수정:

```typescript
{ version: '3.5.0', label: '3.5.0' }
```

### 새 빌드 도구 지원

1. `src/lib/generators/new-tool-generator.ts`에 생성기 생성
2. `ProjectFiles` (Map<string, string>)를 반환하는 함수 구현
3. `src/app/api/generate/route.ts`의 switch 문에 case 추가
4. `src/types/build-tool.ts`에 옵션 추가
5. `src/types/project.ts`의 `BuildToolType` 유니온 업데이트

## 중요 구현 세부사항

### Package Name 자동 생성

`src/components/project-form/project-metadata.tsx`에는 `group` + `artifact`에서 `packageName`을 자동 생성하는 `useEffect`가 있습니다. 이 컴포넌트를 수정할 때 이 동작을 유지해야 합니다.

### 생성기에서 의존성 처리

의존성마다 다른 스코프/설정이 필요합니다:
- **Lombok**: `compileOnly` + `annotationProcessor` (Gradle), pom.xml 플러그인 설정에 `<scope>`
- **DevTools**: `developmentOnly` (Gradle), 스코프 없음 (Maven)
- **Test**: `testImplementation` (Gradle), `<scope>test</scope>` (Maven)

예제는 생성기 파일 참조.

### ZIP 파일 구조

생성된 ZIP은 `artifact` 이름의 루트 폴더를 포함:
```
{artifact}/
├── src/main/java/{packagePath}/
├── src/main/resources/
├── src/test/java/{packagePath}/
├── pom.xml (또는 build.gradle)
└── README.md
```

### 클라이언트/서버 경계

- 모든 폼 컴포넌트는 `'use client'` (인터랙티비티 필요)
- API 라우트는 서버 사이드 (JSZip을 위해 Node.js Buffer 사용)
- 타입 변환: NextResponse body를 위해 `Buffer` → `Uint8Array`

## UI 프레임워크 참고사항

**ShadcnUI** 컴포넌트 사용 (Radix UI primitives + Tailwind):
- `src/components/ui/`의 컴포넌트들은 shadcn에서 복사-붙여넣기한 것
- `@shadcn/ui` 패키지에서 import하지 말 것 (존재하지 않음)
- className 병합을 위해 `src/lib/utils.ts`의 `cn()` 유틸리티 사용
- TailwindCSS 변수는 `src/app/globals.css`에 정의됨

## 언어 및 커뮤니케이션 규칙
- 기본 응답 언어: 한국어
- 코드 주석: 한국어로 작성
- 커밋 메시지: 한국어로 작성
- 문서화: 한국어로 작성 (IMPORTANT)
- 변수명/함수명: 영어 (코드 표준 준수)
