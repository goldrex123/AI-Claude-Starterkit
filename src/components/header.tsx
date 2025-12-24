import { Code2 } from 'lucide-react';

/**
 * 헤더 컴포넌트
 */
export function Header(): React.ReactElement {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <Code2 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Spring Boot Starter Kit
            </h1>
            <p className="text-sm text-muted-foreground">
              프로젝트를 빠르게 시작하세요
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
