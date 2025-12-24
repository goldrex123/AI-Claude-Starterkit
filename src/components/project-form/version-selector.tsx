'use client';

import { ProjectConfig, JavaVersion, PackagingType } from '@/types/project';
import { SPRING_BOOT_VERSIONS } from '@/data/spring-boot-versions';
import { JAVA_VERSIONS } from '@/data/java-versions';
import { PACKAGING_OPTIONS } from '@/lib/constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface VersionSelectorProps {
  config: ProjectConfig;
  onChange: (config: ProjectConfig) => void;
}

/**
 * 버전 선택 컴포넌트
 */
export function VersionSelector({ config, onChange }: VersionSelectorProps): React.ReactElement {
  const handleSpringBootVersionChange = (value: string): void => {
    onChange({ ...config, springBootVersion: value });
  };

  const handleJavaVersionChange = (value: string): void => {
    onChange({ ...config, javaVersion: value as JavaVersion });
  };

  const handlePackagingChange = (value: string): void => {
    onChange({ ...config, packaging: value as PackagingType });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>프로젝트 설정</CardTitle>
        <CardDescription>
          Spring Boot 버전, Java 버전, 패키징 타입을 선택하세요
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="spring-boot-version">Spring Boot</Label>
            <Select
              value={config.springBootVersion}
              onValueChange={handleSpringBootVersionChange}
            >
              <SelectTrigger id="spring-boot-version">
                <SelectValue placeholder="버전 선택" />
              </SelectTrigger>
              <SelectContent>
                {SPRING_BOOT_VERSIONS.map((version) => (
                  <SelectItem key={version.version} value={version.version}>
                    {version.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="java-version">Java</Label>
            <Select
              value={config.javaVersion}
              onValueChange={handleJavaVersionChange}
            >
              <SelectTrigger id="java-version">
                <SelectValue placeholder="버전 선택" />
              </SelectTrigger>
              <SelectContent>
                {JAVA_VERSIONS.map((version) => (
                  <SelectItem key={version.version} value={version.version}>
                    {version.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Packaging</Label>
          <RadioGroup
            value={config.packaging}
            onValueChange={handlePackagingChange}
            className="flex gap-4"
          >
            {PACKAGING_OPTIONS.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={option.value} />
                <Label
                  htmlFor={option.value}
                  className="cursor-pointer"
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {option.description}
                  </div>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
