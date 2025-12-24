# Spring Boot Starter Kit

Spring Boot 프로젝트를 빠르고 쉽게 생성할 수 있는 웹 기반 스타터 킷입니다. [Spring Initializr](https://start.spring.io)와 유사한 기능을 제공합니다.

## 주요 기능

- ✅ **프로젝트 메타데이터 설정**: Group, Artifact, Name, Description, Package Name
- ✅ **빌드 도구 선택**: Maven, Gradle (Groovy), Gradle (Kotlin)
- ✅ **버전 선택**: Spring Boot 3.x, Java 17/21, Packaging (Jar/War)
- ✅ **의존성 관리**: 카테고리별로 그룹화된 40+ 의존성 선택
- ✅ **실시간 검색**: 의존성 이름 및 설명으로 빠른 검색
- ✅ **ZIP 다운로드**: 생성된 프로젝트를 ZIP 파일로 즉시 다운로드
- ✅ **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원

## 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일링**: TailwindCSS
- **UI 컴포넌트**: ShadcnUI (Radix UI 기반)
- **아이콘**: Lucide React
- **ZIP 생성**: JSZip

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

### 프로덕션 빌드

```bash
npm run build
npm start
```

## 사용 방법

1. **프로젝트 메타데이터 입력**
   - Group (예: `com.example`)
   - Artifact (예: `demo`)
   - Name, Description
   - Package Name (자동 생성됨)

2. **빌드 도구 선택**
   - Maven
   - Gradle (Groovy)
   - Gradle (Kotlin)

3. **버전 설정**
   - Spring Boot 버전
   - Java 버전 (17 또는 21)
   - Packaging (Jar 또는 War)

4. **의존성 선택**
   - 카테고리별로 필터링
   - 검색으로 빠르게 찾기
   - 체크박스로 선택/해제

5. **프로젝트 생성**
   - "프로젝트 생성" 버튼 클릭
   - ZIP 파일 자동 다운로드
   - 압축 해제 후 IDE에서 열기

## 지원 의존성 카테고리

- **Web**: Spring Web, Spring Reactive Web
- **SQL**: Spring Data JPA, Spring Data JDBC, MySQL, PostgreSQL, H2
- **NoSQL**: MongoDB, Redis, Elasticsearch
- **Messaging**: RabbitMQ, Kafka
- **Security**: Spring Security, OAuth2
- **Cloud**: Config Client, Eureka, Gateway
- **Developer Tools**: DevTools, Lombok, Configuration Processor
- **Testing**: Spring Boot Test
- **Ops**: Actuator

## 프로젝트 구조

```
claude-nextjs-starterkit/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/generate/       # 프로젝트 생성 API
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/             # React 컴포넌트
│   │   ├── ui/                 # ShadcnUI 기본 컴포넌트
│   │   ├── project-form/       # 프로젝트 설정 폼
│   │   ├── header.tsx
│   │   └── project-generator.tsx
│   ├── lib/                    # 유틸리티
│   │   ├── generators/         # 프로젝트 생성 로직
│   │   │   ├── maven-generator.ts
│   │   │   ├── gradle-groovy-generator.ts
│   │   │   ├── gradle-kotlin-generator.ts
│   │   │   └── file-structure.ts
│   │   └── utils.ts
│   ├── types/                  # TypeScript 타입 정의
│   │   ├── project.ts
│   │   ├── dependency.ts
│   │   └── build-tool.ts
│   └── data/                   # 데이터 소스
│       ├── dependencies.ts     # 의존성 카탈로그
│       ├── spring-boot-versions.ts
│       └── java-versions.ts
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## 개발 가이드

### 새 의존성 추가

`src/data/dependencies.ts` 파일에 새 의존성 객체를 추가하세요:

```typescript
{
  id: 'my-dependency',
  name: 'My Dependency',
  description: '의존성 설명',
  category: 'web',
  groupId: 'com.example',
  artifactId: 'my-dependency',
}
```

### 새 Spring Boot 버전 추가

`src/data/spring-boot-versions.ts` 파일을 업데이트하세요:

```typescript
{ version: '3.5.0', label: '3.5.0' }
```

## 라이선스

MIT License

## 기여

버그 리포트 및 기능 제안은 이슈로 등록해 주세요.

Pull Request도 환영합니다!

---

**Made with ❤️ using Next.js and Spring Boot**
