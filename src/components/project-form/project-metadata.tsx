'use client';

import { ProjectConfig } from '@/types/project';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';

interface ProjectMetadataProps {
  config: ProjectConfig;
  onChange: (config: ProjectConfig) => void;
}

/**
 * 프로젝트 메타데이터 입력 폼
 */
export function ProjectMetadata({ config, onChange }: ProjectMetadataProps): React.ReactElement {
  // Package Name 자동 생성
  useEffect(() => {
    if (config.group && config.artifact) {
      const packageName = `${config.group}.${config.artifact}`;
      if (config.packageName !== packageName) {
        onChange({ ...config, packageName });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.group, config.artifact, config.packageName]);

  const handleChange = (field: keyof ProjectConfig, value: string): void => {
    onChange({ ...config, [field]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>프로젝트 메타데이터</CardTitle>
        <CardDescription>
          프로젝트의 기본 정보를 입력하세요
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="group">Group</Label>
            <Input
              id="group"
              placeholder="com.example"
              value={config.group}
              onChange={(e) => handleChange('group', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="artifact">Artifact</Label>
            <Input
              id="artifact"
              placeholder="demo"
              value={config.artifact}
              onChange={(e) => handleChange('artifact', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            placeholder="Demo"
            value={config.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            placeholder="Demo project for Spring Boot"
            value={config.description}
            onChange={(e) => handleChange('description', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="packageName">Package Name</Label>
          <Input
            id="packageName"
            placeholder="com.example.demo"
            value={config.packageName}
            onChange={(e) => handleChange('packageName', e.target.value)}
            className="bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            Group과 Artifact 기반으로 자동 생성됩니다
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
