import { Dependency, DependencyGroup } from '@/types/dependency';

/**
 * 전체 의존성 목록
 */
const ALL_DEPENDENCIES: Dependency[] = [
  // Web
  {
    id: 'web',
    name: 'Spring Web',
    description: 'Spring MVC를 사용한 RESTful 웹 애플리케이션 구축',
    category: 'web',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-web',
  },
  {
    id: 'webflux',
    name: 'Spring Reactive Web',
    description: 'Spring WebFlux를 사용한 리액티브 웹 애플리케이션',
    category: 'web',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-webflux',
  },

  // SQL
  {
    id: 'data-jpa',
    name: 'Spring Data JPA',
    description: 'JPA를 사용한 데이터 영속성',
    category: 'sql',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-data-jpa',
  },
  {
    id: 'data-jdbc',
    name: 'Spring Data JDBC',
    description: 'JDBC를 사용한 데이터 접근',
    category: 'sql',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-data-jdbc',
  },
  {
    id: 'mysql',
    name: 'MySQL Driver',
    description: 'MySQL JDBC 드라이버',
    category: 'sql',
    groupId: 'com.mysql',
    artifactId: 'mysql-connector-j',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL Driver',
    description: 'PostgreSQL JDBC 드라이버',
    category: 'sql',
    groupId: 'org.postgresql',
    artifactId: 'postgresql',
  },
  {
    id: 'h2',
    name: 'H2 Database',
    description: '인메모리 데이터베이스 (개발/테스트용)',
    category: 'sql',
    groupId: 'com.h2database',
    artifactId: 'h2',
  },
  {
    id: 'flyway',
    name: 'Flyway Migration',
    description: '데이터베이스 마이그레이션 도구',
    category: 'sql',
    groupId: 'org.flywaydb',
    artifactId: 'flyway-core',
  },
  {
    id: 'liquibase',
    name: 'Liquibase Migration',
    description: '데이터베이스 변경 관리 도구',
    category: 'sql',
    groupId: 'org.liquibase',
    artifactId: 'liquibase-core',
  },

  // NoSQL
  {
    id: 'data-mongodb',
    name: 'Spring Data MongoDB',
    description: 'MongoDB 문서 데이터베이스',
    category: 'nosql',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-data-mongodb',
  },
  {
    id: 'data-redis',
    name: 'Spring Data Redis',
    description: 'Redis 키-값 저장소',
    category: 'nosql',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-data-redis',
  },
  {
    id: 'data-elasticsearch',
    name: 'Spring Data Elasticsearch',
    description: 'Elasticsearch 검색 엔진',
    category: 'nosql',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-data-elasticsearch',
  },

  // Messaging
  {
    id: 'amqp',
    name: 'Spring for RabbitMQ',
    description: 'RabbitMQ 메시지 브로커',
    category: 'messaging',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-amqp',
  },
  {
    id: 'kafka',
    name: 'Spring for Apache Kafka',
    description: 'Apache Kafka 메시징',
    category: 'messaging',
    groupId: 'org.springframework.kafka',
    artifactId: 'spring-kafka',
  },

  // Security
  {
    id: 'security',
    name: 'Spring Security',
    description: '인증 및 권한 부여',
    category: 'security',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-security',
  },
  {
    id: 'oauth2-client',
    name: 'OAuth2 Client',
    description: 'OAuth2/OpenID Connect 클라이언트',
    category: 'security',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-oauth2-client',
  },
  {
    id: 'oauth2-resource-server',
    name: 'OAuth2 Resource Server',
    description: 'OAuth2 리소스 서버',
    category: 'security',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-oauth2-resource-server',
  },

  // Cloud
  {
    id: 'cloud-config-client',
    name: 'Config Client',
    description: 'Spring Cloud Config 클라이언트',
    category: 'cloud',
    groupId: 'org.springframework.cloud',
    artifactId: 'spring-cloud-starter-config',
  },
  {
    id: 'cloud-eureka-client',
    name: 'Eureka Discovery Client',
    description: '서비스 디스커버리 클라이언트',
    category: 'cloud',
    groupId: 'org.springframework.cloud',
    artifactId: 'spring-cloud-starter-netflix-eureka-client',
  },
  {
    id: 'cloud-gateway',
    name: 'Gateway',
    description: 'API 게이트웨이',
    category: 'cloud',
    groupId: 'org.springframework.cloud',
    artifactId: 'spring-cloud-starter-gateway',
  },

  // Developer Tools
  {
    id: 'devtools',
    name: 'Spring Boot DevTools',
    description: '개발 시 빠른 재시작 및 라이브 리로드',
    category: 'developer-tools',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-devtools',
  },
  {
    id: 'lombok',
    name: 'Lombok',
    description: '보일러플레이트 코드 자동 생성',
    category: 'developer-tools',
    groupId: 'org.projectlombok',
    artifactId: 'lombok',
  },
  {
    id: 'configuration-processor',
    name: 'Configuration Processor',
    description: '설정 메타데이터 생성',
    category: 'developer-tools',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-configuration-processor',
  },

  // Testing
  {
    id: 'test',
    name: 'Spring Boot Test',
    description: 'JUnit, Mockito 등 테스트 라이브러리',
    category: 'testing',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-test',
  },

  // Ops
  {
    id: 'actuator',
    name: 'Spring Boot Actuator',
    description: '프로덕션 준비 기능 (모니터링, 메트릭)',
    category: 'ops',
    groupId: 'org.springframework.boot',
    artifactId: 'spring-boot-starter-actuator',
  },
];

/**
 * 카테고리별로 그룹화된 의존성 목록
 */
export const DEPENDENCY_GROUPS: DependencyGroup[] = [
  {
    category: 'web',
    label: 'Web',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'web'),
  },
  {
    category: 'sql',
    label: 'SQL',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'sql'),
  },
  {
    category: 'nosql',
    label: 'NoSQL',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'nosql'),
  },
  {
    category: 'messaging',
    label: 'Messaging',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'messaging'),
  },
  {
    category: 'security',
    label: 'Security',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'security'),
  },
  {
    category: 'cloud',
    label: 'Cloud',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'cloud'),
  },
  {
    category: 'developer-tools',
    label: 'Developer Tools',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'developer-tools'),
  },
  {
    category: 'testing',
    label: 'Testing',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'testing'),
  },
  {
    category: 'ops',
    label: 'Ops',
    dependencies: ALL_DEPENDENCIES.filter((d) => d.category === 'ops'),
  },
];

/**
 * ID로 의존성 찾기
 */
export function getDependencyById(id: string): Dependency | undefined {
  return ALL_DEPENDENCIES.find((d) => d.id === id);
}

/**
 * 모든 의존성 목록 반환
 */
export function getAllDependencies(): Dependency[] {
  return ALL_DEPENDENCIES;
}
