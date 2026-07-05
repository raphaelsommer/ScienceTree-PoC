import { Hammer } from 'lucide-react'
import { EmptyState, SectionHeading } from '@/components/ui'

/**
 * Placeholder for a view that a parallel worker will implement.
 * Each page in src/pages/*.tsx starts as a thin wrapper around this.
 */
export function PageStub({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="animate-fade-up">
      <SectionHeading title={title} subtitle={hint} />
      <EmptyState
        icon={<Hammer size={28} />}
        title="This view is being built"
        hint="A parallel worker owns this page. The shared shell, store and data are ready."
      />
    </div>
  )
}
