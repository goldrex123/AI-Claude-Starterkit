'use client';

import { ProjectConfig, BuildToolType } from '@/types/project';
import { BUILD_TOOLS } from '@/types/build-tool';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface BuildToolSelectorProps {
  config: ProjectConfig;
  onChange: (config: ProjectConfig) => void;
}

/**
 * 빌드 도구 선택 컴포넌트
 */
export function BuildToolSelector({ config, onChange }: BuildToolSelectorProps): React.ReactElement {
  const handleChange = (value: string): void => {
    onChange({ ...config, buildTool: value as BuildToolType });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>빌드 도구</CardTitle>
        <CardDescription>
          사용할 빌드 도구를 선택하세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={config.buildTool}
          onValueChange={handleChange}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {BUILD_TOOLS.map((tool) => (
            <div key={tool.id} className="flex items-center space-x-2">
              <RadioGroupItem value={tool.id} id={tool.id} />
              <Label
                htmlFor={tool.id}
                className="flex-1 cursor-pointer"
              >
                <div className="font-medium">{tool.name}</div>
                <div className="text-xs text-muted-foreground">
                  {tool.description}
                </div>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
