import { Header } from '@/components/header';
import { ProjectGenerator } from '@/components/project-generator';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <ProjectGenerator />
      </main>
    </div>
  );
}
