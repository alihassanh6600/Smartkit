import { Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { getToolBySlug } from '../data/tools';
import { ToolLayout } from '../components/ToolLayout';
import { toolComponents } from '../tools/registry';
import { NotFoundPage } from './NotFoundPage';

function ToolLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[240px] flex items-center justify-center text-sm text-slate-400"
    >
      Loading tool...
    </div>
  );
}

export function ToolDetailPage() {
  const { toolSlug } = useParams<{ toolSlug: string }>();
  const tool = getToolBySlug(toolSlug);
  const ToolComponent = tool ? toolComponents[tool.slug] : undefined;

  if (!tool || !ToolComponent) {
    return <NotFoundPage />;
  }

  return (
    <ToolLayout tool={tool}>
      <Suspense fallback={<ToolLoadingFallback />}>
        <ToolComponent key={tool.slug} />
      </Suspense>
    </ToolLayout>
  );
}
