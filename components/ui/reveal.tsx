'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { m, animate, useInView, useReducedMotion, type Variants } from 'motion/react'

// One easing curve and short distances for the whole site (unslop motion pass).
const EASE = [0.22, 1, 0.36, 1] as const
const RISE = 8

interface BaseProps {
  children?: ReactNode
  className?: string
}

/** One short fade-and-rise when a block first scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = RISE,
}: BaseProps & { delay?: number; y?: number }) {
  return (
    <m.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: EASE }}
    >
      {children}
    </m.div>
  )
}

export function Stagger({
  children,
  className,
  stagger = 0.05,
  delay = 0,
}: BaseProps & { stagger?: number; delay?: number }) {
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  return (
    <m.div
      data-reveal=""
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </m.div>
  )
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: RISE },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
}

export function StaggerItem({ children, className }: BaseProps) {
  return (
    <m.div data-reveal="" className={className} variants={itemVariants}>
      {children}
    </m.div>
  )
}

/** A number that tweens up once when it scrolls into view. The real value is server-rendered. */
export function CountUp({
  to,
  suffix = '',
  prefix = '',
  duration = 1.2,
  className,
}: {
  to: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const format = (v: number) => `${prefix}${String(Math.round(v))}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el || reduce || !inView) return
    // Reset to 0 only after mount, then count up to the real value.
    el.textContent = format(0)
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = format(v)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to, duration, prefix, suffix])

  return (
    <>
      <span className="sr-only">{format(to)}</span>
      <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-hidden="true">
        {format(to)}
      </span>
    </>
  )
}

/**
 * Former pointer-tilt card. Tilt was decoration that moved more than a few pixels on hover,
 * so it is now a plain wrapper; kept so existing imports keep working.
 */
export function TiltCard({ children, className }: BaseProps & { max?: number }) {
  return <div className={className}>{children}</div>
}

/** Former scroll parallax, now static (motion pass). Kept so existing imports keep working. */
export function Parallax({ children, className }: BaseProps & { offset?: number }) {
  return <div className={className}>{children}</div>
}
