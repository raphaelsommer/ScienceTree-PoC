import { cn } from '@/lib/cn'

/**
 * Avatar for a persona — accent-coloured square with initials.
 * Falls back to a neutral tile with the given initials when no persona matches.
 */
export function PersonaAvatar({
  accent = 'bg-slate-400',
  initials,
  size = 'md',
  className,
}: {
  accent?: string
  initials: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-xl font-bold text-white',
        size === 'sm' && 'h-8 w-8 text-xs',
        size === 'md' && 'h-11 w-11 text-sm',
        size === 'lg' && 'h-14 w-14 text-base',
        accent,
        className,
      )}
      aria-hidden
    >
      {initials}
    </span>
  )
}
