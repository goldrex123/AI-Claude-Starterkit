import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import { ProjectConfig } from '@/types/project';
import { generateMavenProject } from '@/lib/generators/maven-generator';
import { generateGradleGroovyProject } from '@/lib/generators/gradle-groovy-generator';
import { generateGradleKotlinProject } from '@/lib/generators/gradle-kotlin-generator';
import { ProjectFiles } from '@/lib/generators/file-structure';

/**
 * 프로젝트 생성 API
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // 요청 본문 파싱
    const config: ProjectConfig = await request.json();

    // 유효성 검증
    validateConfig(config);

    // 빌드 도구에 따라 프로젝트 파일 생성
    let projectFiles: ProjectFiles;

    switch (config.buildTool) {
      case 'maven':
        projectFiles = generateMavenProject(config);
        break;
      case 'gradle-groovy':
        projectFiles = generateGradleGroovyProject(config);
        break;
      case 'gradle-kotlin':
        projectFiles = generateGradleKotlinProject(config);
        break;
      default:
        throw new Error(`지원하지 않는 빌드 도구: ${config.buildTool}`);
    }

    // ZIP 파일 생성
    const zipBuffer = await createZipArchive(projectFiles, config.artifact);

    // ZIP 파일 응답
    return new NextResponse(new Uint8Array(zipBuffer), {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${config.artifact}.zip"`,
      },
    });
  } catch (error) {
    console.error('Error generating project:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '프로젝트 생성 중 오류가 발생했습니다',
      },
      { status: 500 }
    );
  }
}

/**
 * 프로젝트 설정 유효성 검증
 */
function validateConfig(config: ProjectConfig): void {
  if (!config.group || !config.group.trim()) {
    throw new Error('Group이 비어있습니다');
  }

  if (!config.artifact || !config.artifact.trim()) {
    throw new Error('Artifact가 비어있습니다');
  }

  if (!config.name || !config.name.trim()) {
    throw new Error('Name이 비어있습니다');
  }

  if (!config.packageName || !config.packageName.trim()) {
    throw new Error('Package Name이 비어있습니다');
  }

  if (!['maven', 'gradle-groovy', 'gradle-kotlin'].includes(config.buildTool)) {
    throw new Error('유효하지 않은 빌드 도구입니다');
  }

  if (!['17', '21'].includes(config.javaVersion)) {
    throw new Error('유효하지 않은 Java 버전입니다');
  }

  if (!['jar', 'war'].includes(config.packaging)) {
    throw new Error('유효하지 않은 패키징 타입입니다');
  }
}

/**
 * ZIP 아카이브 생성
 */
async function createZipArchive(
  files: ProjectFiles,
  projectName: string
): Promise<Buffer> {
  const zip = new JSZip();

  // 모든 파일을 ZIP에 추가
  files.forEach((content, path) => {
    zip.file(`${projectName}/${path}`, content);
  });

  // ZIP 파일 생성
  const zipBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: {
      level: 9,
    },
  });

  return zipBuffer;
}
