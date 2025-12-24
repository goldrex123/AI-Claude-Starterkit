'use client';

import { useState } from 'react';
import { ProjectConfig, defaultProjectConfig } from '@/types/project';
import { ProjectMetadata } from './project-form/project-metadata';
import { BuildToolSelector } from './project-form/build-tool-selector';
import { VersionSelector } from './project-form/version-selector';
import { DependencySelector } from './project-form/dependency-selector';
import { Button } from './ui/button';
import { Download, Loader2 } from 'lucide-react';

/**
 * 프로젝트 생성기 메인 컴포넌트
 */
export function ProjectGenerator(): React.ReactElement {
  const [config, setConfig] = useState<ProjectConfig>(defaultProjectConfig);
  const [isGenerating, setIsGenerating] = useState(false);

  /**
   * 프로젝트 생성 핸들러
   */
  const handleGenerate = async (): Promise<void> => {
    try {
      setIsGenerating(true);

      // API 호출
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      if (!response.ok) {
        throw new Error('프로젝트 생성에 실패했습니다');
      }

      // ZIP 파일 다운로드
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${config.artifact}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error generating project:', error);
      alert('프로젝트 생성 중 오류가 발생했습니다');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <ProjectMetadata config={config} onChange={setConfig} />
      <BuildToolSelector config={config} onChange={setConfig} />
      <VersionSelector config={config} onChange={setConfig} />
      <DependencySelector config={config} onChange={setConfig} />

      <div className="flex justify-center pt-4">
        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="min-w-[200px]"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              생성 중...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              프로젝트 생성
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
