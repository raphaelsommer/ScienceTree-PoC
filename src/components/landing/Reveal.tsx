import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * A viewport-triggered fade-up wrapper used across the landing sections.
 * Keeps the framer-motion boilerplate in one place so sections stay readable.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}

/** A consistent, generously spaced landing section shell with an eyebrow label. */
export function LandingSection({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id?: string
  eyebrow?: ReactNode
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('scroll-mt-24', className)}>
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <div className="mb-3 flex justify-center">
              <span className="st-chip bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                {eyebrow}
              </span>
            </div>
          )}
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          {intro && (
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
              {intro}
            </p>
          )}
        </div>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}
