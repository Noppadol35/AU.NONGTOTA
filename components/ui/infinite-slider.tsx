'use client'

import * as React from 'react'
import { m, useAnimationFrame, useMotionValue } from 'motion/react'

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

export type InfiniteSliderProps = {
  children: React.ReactNode
  direction?: 'horizontal' | 'vertical'
  /** px per second */
  speed?: number
  /** px per second while a mouse hovers (0 = pause) */
  speedOnHover?: number
  /** px between items */
  gap?: number
  /** true = moves right (horizontal) / down (vertical) */
  reverse?: boolean
  className?: string
  ariaLabel?: string
}

// Clones must stay clickable by mouse/touch, so `inert` is NOT used (it blocks pointer events).
// They are aria-hidden and every focusable descendant is taken out of the tab order instead.
const FOCUSABLE = 'a[href],button,input,select,textarea,[tabindex]'
const unfocusable = (root: Element) => {
  root.querySelectorAll(FOCUSABLE).forEach((n) => {
    if (n.getAttribute('tabindex') !== '-1') n.setAttribute('tabindex', '-1')
  })
}
const markClone = (el: HTMLDivElement | null) => {
  if (el) unfocusable(el)
}
const TOUCH_RESUME_MS = 3000

const FADE_PX = 48 // matches the 3rem edge fade
const MAX_DT = 64 // ms; clamp so a long frame gap (tab switch, jank) never jumps

export function InfiniteSlider({
  children,
  direction = 'horizontal',
  speed = 28,
  speedOnHover = 0,
  gap = 16,
  reverse = false,
  className,
  ariaLabel,
}: InfiniteSliderProps) {
  const vertical = direction === 'vertical'
  const reduced = usePrefersReducedMotion()

  const containerRef = React.useRef<HTMLDivElement>(null)
  const setRef = React.useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Mutable animation state (never triggers renders)
  const offsetRef = React.useRef(0)
  const velocityRef = React.useRef(0)
  const setSizeRef = React.useRef(0)
  const hoveredRef = React.useRef(false)
  const focusedRef = React.useRef(false)
  const visibleRef = React.useRef(true)
  const touchPausedRef = React.useRef(false)
  const touchTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  // Same value on server and first client render: first set + one clone.
  const [copies, setCopies] = React.useState(2)

  const write = React.useCallback(
    (offset: number) => {
      const size = setSizeRef.current
      // forward: -offset (0 -> -size). reverse: offset - size (-size -> 0). Both loop seamlessly.
      const pos = reverse ? offset - size : -offset
      if (vertical) y.set(pos)
      else x.set(pos)
    },
    [reverse, vertical, x, y]
  )

  // Measure set + container
  React.useEffect(() => {
    if (reduced) return
    const container = containerRef.current
    const set = setRef.current
    if (!container || !set) return

    const measure = () => {
      const cr = container.getBoundingClientRect()
      const sr = set.getBoundingClientRect()
      const containerSize = vertical ? cr.height : cr.width
      const setSize = vertical ? sr.height : sr.width
      const prev = setSizeRef.current
      if (setSize > 0 && prev > 0 && Math.abs(prev - setSize) > 0.01) {
        offsetRef.current = (offsetRef.current / prev) * setSize
      }
      setSizeRef.current = setSize
      const next = setSize > 0 ? Math.max(2, Math.ceil(containerSize / setSize) + 1) : 2
      setCopies((c) => (c === next ? c : next))
      if (setSize > 0) write(offsetRef.current)
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    ro.observe(set)
    return () => ro.disconnect()
  }, [reduced, vertical, write, gap])

  // Keep clone descendants out of the tab order, even after children re-render.
  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const apply = () =>
      container.querySelectorAll('[data-slot="infinite-slider-clone"]').forEach(unfocusable)
    apply()
    if (typeof MutationObserver === 'undefined') return
    const mo = new MutationObserver(apply)
    mo.observe(container, { childList: true, subtree: true })
    return () => mo.disconnect()
  })

  React.useEffect(
    () => () => {
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    },
    []
  )

  // Pause while off-screen
  React.useEffect(() => {
    const container = containerRef.current
    if (reduced || !container || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => {
      if (entry) visibleRef.current = entry.isIntersecting
    })
    io.observe(container)
    return () => io.disconnect()
  }, [reduced])

  useAnimationFrame((_, delta) => {
    if (reduced) return
    const size = setSizeRef.current
    if (size <= 0) return

    const dt = Math.min(delta, MAX_DT)
    const paused = focusedRef.current || touchPausedRef.current || !visibleRef.current || document.hidden
    const target = paused ? 0 : hoveredRef.current ? Math.max(0, speedOnHover) : Math.max(0, speed)

    let v = velocityRef.current
    if (target === 0 && v < 0.01) {
      velocityRef.current = 0
      return
    }
    v += (target - v) * (1 - Math.exp(-dt / 200))
    velocityRef.current = v

    offsetRef.current = (offsetRef.current + (v * dt) / 1000) % size
    write(offsetRef.current)
  })

  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') hoveredRef.current = true
  }
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') hoveredRef.current = false
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    touchTimerRef.current = null
    touchPausedRef.current = true
  }
  const onPointerRelease = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    touchTimerRef.current = setTimeout(() => {
      touchPausedRef.current = false
      touchTimerRef.current = null
    }, TOUCH_RESUME_MS)
  }

  const onFocusCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    // Only keyboard focus pauses; a mouse click on a link must not leave the track stuck.
    let keyboard = true
    try {
      keyboard = (e.target as Element).matches(':focus-visible')
    } catch {
      keyboard = true
    }
    if (!keyboard) return
    focusedRef.current = true
    if (reduced) return
    velocityRef.current = 0
    const container = containerRef.current
    const size = setSizeRef.current
    const el = e.target as HTMLElement
    if (!container || size <= 0 || !(el instanceof HTMLElement)) return

    const cr = container.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    const cStart = vertical ? cr.top : cr.left
    const cEnd = vertical ? cr.bottom : cr.right
    const eStart = vertical ? er.top : er.left
    const eEnd = vertical ? er.bottom : er.right
    const inset = eEnd - eStart + 2 * FADE_PX <= cEnd - cStart ? FADE_PX : 0

    let delta = 0 // positive = move content toward the end (right/down)
    if (eStart < cStart + inset) delta = cStart + inset - eStart
    else if (eEnd > cEnd - inset) delta = cEnd - inset - eEnd
    if (delta === 0) return

    // forward: pos = -offset; reverse: pos = offset - size
    const next = offsetRef.current + (reverse ? delta : -delta)
    // Clamp (not wrap): focusable content only lives in the first set, so stay in [0, size].
    offsetRef.current = Math.min(size, Math.max(0, next))
    write(offsetRef.current)
  }

  const onBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    const next = e.relatedTarget as Node | null
    if (!next || !e.currentTarget.contains(next)) focusedRef.current = false
  }

  const setStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: vertical ? 'column' : 'row',
    flexShrink: 0,
    gap,
    // trailing gap keeps the seam spacing identical to the inner spacing
    ...(vertical ? { paddingBottom: gap } : { paddingRight: gap }),
  }

  const region = ariaLabel ? { role: 'region' as const, 'aria-label': ariaLabel } : {}

  return (
    <div
      ref={containerRef}
      {...region}
      data-slot="infinite-slider"
      tabIndex={reduced ? 0 : undefined}
      className={cn(
        'relative',
        reduced
          ? vertical
            ? 'overflow-y-auto snap-y snap-mandatory'
            : 'overflow-x-auto snap-x snap-mandatory'
          : vertical
            ? 'overflow-y-clip [mask-image:linear-gradient(to_bottom,transparent,#000_3rem,#000_calc(100%-3rem),transparent)]'
            : 'overflow-x-clip [mask-image:linear-gradient(to_right,transparent,#000_3rem,#000_calc(100%-3rem),transparent)]',
        className
      )}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerRelease}
      onPointerCancel={onPointerRelease}
      onFocusCapture={onFocusCapture}
      onBlurCapture={onBlurCapture}
    >
      {reduced ? (
        <div ref={setRef} data-slot="infinite-slider-set" style={setStyle}>
          {children}
        </div>
      ) : (
        <m.div
          data-slot="infinite-slider-track"
          className={vertical ? 'flex flex-col' : 'flex w-max'}
          style={{ ...(vertical ? { y } : { x }), willChange: 'transform' }}
        >
          <div ref={setRef} data-slot="infinite-slider-set" style={setStyle}>
            {children}
          </div>
          {Array.from({ length: copies - 1 }, (_, i) => (
            <div
              key={i}
              ref={markClone}
              aria-hidden="true"
              data-slot="infinite-slider-clone"
              style={setStyle}
            >
              {children}
            </div>
          ))}
        </m.div>
      )}
    </div>
  )
}

export default InfiniteSlider
