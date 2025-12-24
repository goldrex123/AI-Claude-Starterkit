'use client';

import { useState, useMemo } from 'react';
import { ProjectConfig } from '@/types/project';
import { DependencyCategory } from '@/types/dependency';
import { DEPENDENCY_GROUPS, getDependencyById } from '@/data/dependencies';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DependencySelectorProps {
  config: ProjectConfig;
  onChange: (config: ProjectConfig) => void;
}

/**
 * 의존성 선택 컴포넌트
 */
export function DependencySelector({ config, onChange }: DependencySelectorProps): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DependencyCategory | 'all'>('all');

  // 필터링된 의존성 그룹
  const filteredGroups = useMemo(() => {
    return DEPENDENCY_GROUPS.map((group) => {
      const filteredDeps = group.dependencies.filter((dep) => {
        const matchesSearch =
          searchQuery === '' ||
          dep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dep.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || dep.category === selectedCategory;
        return matchesSearch && matchesCategory;
      });

      return {
        ...group,
        dependencies: filteredDeps,
      };
    }).filter((group) => group.dependencies.length > 0);
  }, [searchQuery, selectedCategory]);

  // 의존성 토글
  const toggleDependency = (depId: string): void => {
    const newDeps = config.dependencies.includes(depId)
      ? config.dependencies.filter((id) => id !== depId)
      : [...config.dependencies, depId];
    onChange({ ...config, dependencies: newDeps });
  };

  // 의존성 제거
  const removeDependency = (depId: string): void => {
    const newDeps = config.dependencies.filter((id) => id !== depId);
    onChange({ ...config, dependencies: newDeps });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>의존성</CardTitle>
        <CardDescription>
          프로젝트에 필요한 라이브러리를 선택하세요
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 검색 입력 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="의존성 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* 카테고리 탭 */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('all')}
          >
            All
          </Button>
          {DEPENDENCY_GROUPS.map((group) => (
            <Button
              key={group.category}
              variant={selectedCategory === group.category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(group.category)}
            >
              {group.label}
            </Button>
          ))}
        </div>

        {/* 선택된 의존성 */}
        {config.dependencies.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              선택됨 ({config.dependencies.length})
            </Label>
            <div className="flex flex-wrap gap-2">
              {config.dependencies.map((depId) => {
                const dep = getDependencyById(depId);
                if (!dep) return null;
                return (
                  <Badge key={depId} variant="secondary" className="gap-1">
                    {dep.name}
                    <button
                      onClick={() => removeDependency(depId)}
                      className="ml-1 hover:text-destructive"
                      aria-label={`${dep.name} 제거`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
            </div>
          </div>
        )}

        {/* 의존성 리스트 */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredGroups.map((group) => (
            <div key={group.category} className="space-y-2">
              <h3 className="font-semibold text-sm text-muted-foreground">
                {group.label}
              </h3>
              <div className="space-y-2">
                {group.dependencies.map((dep) => (
                  <div
                    key={dep.id}
                    className="flex items-start space-x-2 p-2 rounded-md hover:bg-muted/50 cursor-pointer"
                    onClick={() => toggleDependency(dep.id)}
                  >
                    <Checkbox
                      id={dep.id}
                      checked={config.dependencies.includes(dep.id)}
                      onCheckedChange={() => toggleDependency(dep.id)}
                    />
                    <Label
                      htmlFor={dep.id}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-medium">{dep.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {dep.description}
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredGroups.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              검색 결과가 없습니다
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
