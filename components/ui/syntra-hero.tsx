'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, PointerEvent as ReactPointerEvent, ReactNode, SVGProps } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import {
  Award,
  BadgeCheck,
  Car,
  ClipboardList,
  Cog,
  Gauge,
  KeyRound,
  Menu,
  MousePointer2,
  Phone,
  Receipt,
  Search,
  ShieldCheck,
  Users,
  Wrench,
  X,
  Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useT } from '@/components/locale-provider'
import { LanguageSwitcher } from '@/components/language-switcher'
import { BrandLogo, BrandName } from '@/components/brand'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'

// Block stylesheet, inlined because the component is a single file. Dark theme for AU.NONGTOTA.
const BLOCK_CSS = `
:root {
  --color-n3-page: #040609;
  --color-n3-ink: #f5f7fa;
  --color-n3-grey: #a7b0be;
  --color-n3-line: #384252;
  --color-n3-accent: #ef4343;
  --color-n3-accent-text: #ef4343; /* small red text */
  --color-n3-accent-strong: #dc2626; /* fill behind white text */
}

@media (prefers-color-scheme: light) {
  :root {
    --color-n3-page: #f5f6f8;
    --color-n3-ink: #040609;
    --color-n3-grey: #384252;
    --color-n3-line: #cfd5de;
    --color-n3-accent: #ef4343;
    --color-n3-accent-text: #b91c1c;
    --color-n3-accent-strong: #dc2626;
  }
}

/* Tokens are named for their role, so the markup survives a palette change. */

/* ---------- One alignment system: the nav and the hero share it ---------- */
.n3-root {
  --n3-gutter: 20px;
  --n3-nav-space: 76px; /* replaced by the measured height of the real nav */

  /* Fonts come from next/font in app/layout.tsx (Onest + a Thai face). */
  --font-n3-sans: var(--font-onest), var(--font-thai), ui-sans-serif, system-ui, sans-serif;
}

@media (min-width: 640px) {
  .n3-root {
    --n3-gutter: 32px;
  }
}

@media (min-width: 1024px) {
  .n3-root {
    --n3-gutter: 56px;
  }
}

.n3-frame {
  padding-left: var(--n3-gutter);
  padding-right: var(--n3-gutter);
}

/* dvh, not vh: on mobile 100vh is the large viewport and would overflow under the URL bar. */
.n3-hero {
  min-height: calc(100dvh - var(--n3-nav-space));
}

@media (max-width: 1023px) {
  .n3-hero {
    min-height: 0;
  }
}

/* ---------- Type ---------- */
.n3-h1 {
  font-size: clamp(2.25rem, 1rem + 3.2vw, 3.9rem);
  line-height: 1.2; /* Thai glyphs with stacked marks clip below ~1.15 */
  letter-spacing: -0.02em;
}

:lang(th) .n3-h1 {
  line-height: 1.3;
  letter-spacing: 0;
}

/* The shop name: clearly bigger and heavier (Kanit 800 via BrandName) than the 500-weight lines above. */
.n3-brand-line {
  font-size: 1.15em;
  line-height: 1.25;
  margin-top: 0.06em;
}

:lang(th) .n3-brand-line {
  line-height: 1.5; /* Kanit's Thai marks stack tall; the extra room keeps them unclipped */
  margin-top: 0;
}

@media (max-width: 359px) {
  .n3-brand-line {
    font-size: 1.05em;
  }
}

/* ---------- Background: near-black with a slate wash behind the visual ---------- */
.n3-bg {
  background:
    radial-gradient(ellipse 60% 70% at 74% 52%, rgb(56 66 82 / 0.35) 0%, rgb(56 66 82 / 0) 70%),
    radial-gradient(ellipse 50% 40% at 100% 0%, rgb(56 66 82 / 0.22) 0%, rgb(56 66 82 / 0) 70%),
    var(--color-n3-page);
}

.n3-halo {
  border-radius: 9999px;
  background: radial-gradient(closest-side, rgb(56 66 82 / 0.45), rgb(56 66 82 / 0));
}

/* The floor grid runs under the whole hero: clearest beneath the visual and along the bottom,
   dissolving toward the top left so the headline sits on a clean background. */
.n3-floor {
  --n3-floor-area: radial-gradient(ellipse 75% 80% at 72% 70%, #000 20%, transparent 100%);

  /* The lines also dissolve into the right edge and the bottom of the hero instead of stopping. */
  --n3-floor-edges:
    linear-gradient(to left, transparent 0%, #000 22%), linear-gradient(to top, transparent 0%, #000 28%);

  -webkit-mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
  opacity: 0.3;
}

@media (max-width: 1023px) {
  .n3-floor {
    --n3-floor-area: radial-gradient(ellipse 90% 60% at 50% 75%, #000 20%, transparent 100%);
  }
}

/* The orbits and construction lines dissolve toward the copy instead of running under it. */
.n3-fade-edge {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%);
  mask-image: linear-gradient(to right, transparent 0%, #000 14%);
}

@media (max-width: 1023px) {
  .n3-fade-edge {
    -webkit-mask-image: none;
    mask-image: none;
  }
}

/* ---------- Nav ---------- */
/* backdrop-filter doesn't transition, so the background and border fade and the blur switches. */
.n3-nav-bar {
  border-bottom: 1px solid transparent;
  transition:
    background-color 300ms ease,
    border-color 300ms ease;
}

.n3-nav-bar-scrolled {
  background-color: rgb(4 6 9 / 0.78);
  border-bottom-color: rgb(255 255 255 / 0.06);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

/* ---------- Buttons: colour steps only ---------- */
.n3-btn-primary {
  background-color: var(--color-n3-accent-strong);
  color: #fff;
  transition: background-color 150ms ease;
}

.n3-btn-primary:hover {
  background-color: #b91c1c;
}

.n3-btn-secondary {
  background-color: rgb(255 255 255 / 0.04);
  transition: background-color 150ms ease;
}

.n3-btn-secondary:hover {
  background-color: rgb(255 255 255 / 0.1);
}

/* ---------- Intro ---------- */
/* CSS, not motion: the copy, nav and core play in from the first paint instead of waiting for
   hydration, so the largest text is painted (and LCP recorded) without the JavaScript. Each
   element sets its own animation-delay. Fill 'backwards', not 'both': a finished animation left
   filling would keep the header a backdrop root and stop the nav bar's blur reaching the page. */
.n3-rise {
  animation: n3-rise 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.n3-drop {
  animation: n3-drop 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.n3-enter {
  animation: n3-enter 1100ms cubic-bezier(0.22, 1, 0.36, 1) 250ms backwards;
}

@keyframes n3-rise {
  from {
    opacity: 0;
    translate: 0 12px;
  }
}

@keyframes n3-drop {
  from {
    opacity: 0;
    translate: 0 -12px;
  }
}

@keyframes n3-enter {
  from {
    opacity: 0;
    scale: 0.97;
  }
}

@media (prefers-reduced-motion: reduce) {
  .n3-rise,
  .n3-drop,
  .n3-enter {
    animation: none;
  }
}

/* ---------- Stage cards: dark glass that hides the lines behind the type ---------- */
.n3-stage-card {
  border: 1px solid rgb(56 66 82 / 0.7);
  border-radius: 1.3em;
  background: rgb(10 14 20 / 0.78);
  box-shadow:
    0 1px 2px rgb(0 0 0 / 0.4),
    0 14px 34px -18px rgb(0 0 0 / 0.5),
    inset 0 1px 0 rgb(255 255 255 / 0.05);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  transition:
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.n3-stage-card-lit {
  border-color: rgb(239 67 67 / 0.5);
  box-shadow:
    0 1px 2px rgb(0 0 0 / 0.4),
    0 18px 38px -18px rgb(0 0 0 / 0.6),
    inset 0 1px 0 rgb(255 255 255 / 0.05);
}

/* On small laptops the visual is too narrow for the tool icons beside the text; the cards keep
   their number, icon, title and outputs. */
@container (max-width: 640px) {
  .n3-stage-tools {
    display: none;
  }
}

/* The phone list keeps number, title and what's included; the tool icons only crowd it. */
.n3-stage-list .n3-stage-tools {
  display: none;
}

/* ---------- Light mode: the gunmetal plates and the red seam stay; the page around them lightens ---------- */
@media (prefers-color-scheme: light) {
  .n3-bg {
    background:
      radial-gradient(ellipse 60% 70% at 74% 52%, rgb(255 255 255 / 0.9) 0%, rgb(255 255 255 / 0) 70%),
      radial-gradient(ellipse 50% 40% at 100% 0%, rgb(255 255 255 / 0.7) 0%, rgb(255 255 255 / 0) 70%),
      var(--color-n3-page);
  }

  .n3-halo {
    background: radial-gradient(closest-side, rgb(255 255 255 / 0.85), rgb(255 255 255 / 0));
  }

  .n3-floor {
    opacity: 0.2;
  }

  .n3-btn-secondary {
    background-color: rgb(4 6 9 / 0.03);
  }

  .n3-btn-secondary:hover {
    background-color: rgb(4 6 9 / 0.07);
  }

  .n3-core-shadow {
    opacity: 0.55;
  }

  .n3-nav-bar-scrolled {
    background-color: rgb(245 246 248 / 0.8);
    border-bottom-color: rgb(56 66 82 / 0.12);
  }

  .n3-stage-card {
    border-color: #d5dae2;
    background: rgb(255 255 255 / 0.85);
    box-shadow:
      0 1px 2px rgb(4 6 9 / 0.06),
      0 14px 34px -18px rgb(4 6 9 / 0.18);
  }

  .n3-stage-card-lit {
    border-color: rgb(239 67 67 / 0.55);
    box-shadow:
      0 1px 2px rgb(4 6 9 / 0.06),
      0 18px 38px -18px rgb(4 6 9 / 0.28);
  }
}
`

// ───── components/motionuikit/sections/syntra/geometry.ts ─────
/**
 * Shared isometric geometry. Everything on the core is a rounded square in a flat plane,
 * projected with the same 2:1 isometric matrix, so faces, seams and inlays all agree.
 */

const ISO_X = 0.866
const ISO_Y = 0.5

const CX = 500
const CY = 500

// Isometric ring flattening (true isometric circle height / width).
const RING_FLATTEN = 0.57

// Horizontal radii of the two orbits around the core, inner and outer.
const RING_RX = [400, 530] as const

type SlabType = {
  // half the side length of the square footprint
  half: number

  // corner radius of the footprint
  radius: number

  // screen y of the top face centre
  top: number

  // vertical thickness
  depth: number
}

// Stack, bottom to top. Each slab sits `gap` above the one below it; the gap is where the light lives.
const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 }
const SEAM_GAP = 9
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 }
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 }

type Point = [number, number]

// Server and browser can disagree in the last float digit, which React reports as a hydration mismatch.
const round = (n: number) => Math.round(n * 100) / 100

const project = (x: number, y: number, cx = CX, cy = CY): Point => {
  return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y]
}

// Rounded square in plane coordinates, walked once around.
const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half)
  const c = half - r

  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270]
  ]

  const pts: Point[] = []

  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180

      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)])
    }
  }

  return pts
}

const toPath = (pts: Point[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)

  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)))
}

// A vertically extruded convex shape is the convex hull of its top and bottom outlines.
const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: Point, a: Point, b: Point) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

  const build = (list: Point[]) => {
    const out: Point[] = []

    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop()
      out.push(p)
    }

    out.pop()

    return out
  }

  return [...build(pts), ...build([...pts].reverse())]
}

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)
  const outline = footprint(half, radius)
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top))
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth))

  return toPath(hull([...upper, ...lower]))
}

// A point on one of the two visible side faces. u runs along the face, v down its thickness.
const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab

  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top)

    return [x, y + depth * v]
  }

  const [x, y] = project(half, half - 2 * half * u, CX, top)

  return [x, y + depth * v]
}

// Transform that lays a local (x, y) rectangle onto a side face, or onto a top plane.
const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`
}

// ───── assets/motionuikit/svg/syntra-core-parts.tsx ─────
/**
 * The parts the resting core and its exploded view are both drawn from. Each slab is a rounded
 * square in an isometric plane; depth comes from the extruded side faces, bevels, and gradients
 * that assume light from the upper left.
 */

const RED = '#ef4343'

type FaceProps = { slab: SlabType; side: 'left' | 'right'; u: number; v: number }

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
  glow
}: FaceProps & { w: number; h: number; fill: string; glow?: boolean }) => {
  // Vars
  const [x, y] = facePoint(slab, side, u, v)

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter='url(#n3-blur-sm)'
          opacity='0.75'
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  )
}

type PanelLineProps = {
  slab: SlabType
  side: 'left' | 'right'
  v: number
  from?: number
  to?: number
}

// A thin panel line running along a side face.
const PanelLine = ({ slab, side, v, from = 0.14, to = 0.86 }: PanelLineProps) => {
  // Vars
  const [x1, y1] = facePoint(slab, side, from, v)
  const [x2, y2] = facePoint(slab, side, to, v)

  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke='#4a5468' strokeWidth='0.9' opacity='0.8' />
}

type FastenerProps = { slab: SlabType; x: number; y: number }

// A round fastener sunk into a top face, laid in the plane.
const Fastener = ({ slab, x, y }: FastenerProps) => {
  // Vars
  const [px, py] = project(x, y, CX, slab.top)

  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r='6.5' fill='url(#n3-hole)' stroke='#4a5468' strokeWidth='1' />
    </g>
  )
}

const SlabBody = ({ slab }: { slab: SlabType }) => {
  return (
    <g>
      <path d={bodyPath(slab)} fill='url(#n3-side)' />
      <path d={bodyPath(slab)} fill='url(#n3-side-shade)' />
      <path d={bodyPath(slab)} fill='none' stroke='#4a5468' strokeWidth='1' opacity='0.85' />
    </g>
  )
}

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => {
  return (
    <g>
      <path d={topPath(slab)} fill='url(#n3-bevel)' stroke='#4a5468' strokeWidth='1' />
      {/* Rim light: a thin pale-slate edge so the dark plate separates from the dark page. */}
      <path d={topPath(slab)} fill='none' stroke='#9aa6ba' strokeWidth='1' strokeOpacity='0.4' />
      <path d={topPath(slab, 4.5)} fill='url(#n3-top)' stroke='#fff' strokeWidth='1' strokeOpacity='0.12' />
      {groove !== undefined && <path d={topPath(slab, groove)} fill='none' stroke='#10151c' strokeWidth='1.2' />}
    </g>
  )
}

// Side colours of the car mark's extrusion, bottom layer first: darker where it meets the plate.
const LOGO_SIDE = ['#7f1d1d', '#991b1b', '#b91c1c']
const LOGO_SCALE = 2.9

/**
 * The lucide Car drawn flat in the cap's top plane: a soft dark shadow, a few stacked darker red
 * copies for thickness, and the red top copy. Lucide icons are 24x24, centred here on (x, y).
 */
const CoreLogo = ({ x, y }: { x: number; y: number }) => {
  // Vars
  const plane = (lift: number) => `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`
  const car = (color: string) => <Car x={-12} y={-12} width={24} height={24} color={color} strokeWidth={2.2} aria-hidden />

  return (
    <g>
      <g transform={`${plane(0)} translate(0.9 0.9)`} opacity='0.6' filter='url(#n3-blur-sm)'>
        {car('#000')}
      </g>
      {LOGO_SIDE.map((color, k) => (
        <g key={color} transform={plane(k)}>
          {car(color)}
        </g>
      ))}
      <g transform={plane(LOGO_SIDE.length)}>{car(RED)}</g>
    </g>
  )
}

const CoreDefs = () => {
  return (
    <defs>
      <linearGradient id='n3-side' x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' stopColor='#2a3342' />
        <stop offset='0.46' stopColor='#222a36' />
        <stop offset='0.5' stopColor='#171d27' />
        <stop offset='1' stopColor='#1b222d' />
      </linearGradient>
      <linearGradient id='n3-side-shade' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0.45' stopColor='#000' stopOpacity='0' />
        <stop offset='1' stopColor='#000' stopOpacity='0.3' />
      </linearGradient>
      <linearGradient id='n3-bevel' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#384252' />
        <stop offset='1' stopColor='#2f3846' />
      </linearGradient>
      <linearGradient id='n3-top' x1='0.1' y1='0' x2='0.9' y2='1'>
        <stop offset='0' stopColor='#2f3846' />
        <stop offset='1' stopColor='#262e3b' />
      </linearGradient>
      <linearGradient id='n3-inlay' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#262e3b' />
        <stop offset='1' stopColor='#2f3846' />
      </linearGradient>
      <linearGradient id='n3-seam' x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' stopColor='#fca5a5' />
        <stop offset='0.5' stopColor={RED} />
        <stop offset='1' stopColor='#f87171' />
      </linearGradient>
      <linearGradient id='n3-slot' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0' stopColor='#080b10' />
        <stop offset='1' stopColor='#141a23' />
      </linearGradient>
      <radialGradient id='n3-hole' cx='0.5' cy='0.4' r='0.7'>
        <stop offset='0' stopColor='#10151c' />
        <stop offset='1' stopColor='#2a3342' />
      </radialGradient>
      <filter id='n3-blur-sm' x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='3.5' />
      </filter>
      <filter id='n3-blur-glow' x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='9' />
      </filter>
      <filter id='n3-blur-spill' x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='18' />
      </filter>
    </defs>
  )
}

// ───── assets/motionuikit/svg/syntra-core-object.tsx ─────
/**
 * The core at rest: three gunmetal slabs (base, mid, cap), each a rounded square laid in an isometric
 * plane, with a red light seam between the base and mid slabs and the car mark inlaid on the cap.
 */
const CORE_COPY = {
  th: { label: 'กระบวนการซ่อมของ AU.NONGTOTA' },
  en: { label: 'AU.NONGTOTA repair process' }
}

const SyntraCoreObject = (props: SVGProps<SVGSVGElement>) => {
  const t = useT(CORE_COPY)

  // Vars
  const seam: SlabType = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1
  }

  const spillDy = BASE.top - MID.top
  const [logoX, logoY] = [CX, CAP.top]

  return (
    <svg viewBox='0 0 1000 1000' role='img' aria-label={t.label} {...props}>
      <CoreDefs />

      {/* Base slab, a tray the others sit in. */}
      <SlabBody slab={BASE} />
      <SlabTop slab={BASE} groove={10} />
      <PanelLine slab={BASE} side='left' v={0.3} />
      <PanelLine slab={BASE} side='right' v={0.3} />
      <FaceMark slab={BASE} side='right' u={0.5} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
      <FaceMark slab={BASE} side='right' u={0.58} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
      <FaceMark slab={BASE} side='right' u={0.66} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
      <FaceMark slab={BASE} side='left' u={0.32} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
      <FaceMark slab={BASE} side='left' u={0.4} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />

      {/* Light from the seam spills onto the tray and out along its own edge. */}
      <path d={topPath(MID, 4, CX, spillDy)} fill={RED} opacity='0.24' filter='url(#n3-blur-spill)' />
      <path d={bodyPath(seam)} fill={RED} opacity='0.6' filter='url(#n3-blur-glow)' />
      <path d={bodyPath(seam)} fill='url(#n3-seam)' />

      {/* Mid slab. */}
      <SlabBody slab={MID} />
      <SlabTop slab={MID} groove={11} />
      <PanelLine slab={MID} side='left' v={0.78} />
      <PanelLine slab={MID} side='right' v={0.78} />
      <FaceMark slab={MID} side='left' u={0.62} v={0.42} w={34} h={7.5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='left' u={0.34} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='left' u={0.42} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='right' u={0.44} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='right' u={0.52} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='right' u={0.68} v={0.42} w={22} h={4.5} fill='url(#n3-slot)' />
      <FaceMark slab={MID} side='left' u={0.2} v={0.42} w={7} h={2.6} fill={RED} glow />

      <Fastener slab={MID} x={0} y={-MID.half + 28} />
      <Fastener slab={MID} x={-MID.half + 28} y={0} />
      <Fastener slab={MID} x={MID.half - 28} y={0} />
      <Fastener slab={MID} x={0} y={MID.half - 28} />

      {/* Cap slab and its inlaid mark. */}
      <SlabBody slab={CAP} />
      <SlabTop slab={CAP} />
      <path d={topPath(CAP, 19)} fill='url(#n3-inlay)' stroke='#4a5468' strokeWidth='1.2' />
      <path d={topPath(CAP, 20.5)} fill='none' stroke='#fff' strokeWidth='1' strokeOpacity='0.12' />

      <CoreLogo x={logoX} y={logoY} />
    </svg>
  )
}

// ───── assets/motionuikit/svg/syntra-core-shadow.tsx ─────
// The soft contact shadow under the core, laid on the floor plane below the base slab.
const SyntraCoreShadow = (props: SVGProps<SVGSVGElement>) => {
  // Vars
  const floor = { ...BASE, top: BASE.top + BASE.depth + 30 }

  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <filter id='n3-blur-lg' x='-30%' y='-30%' width='160%' height='160%'>
          <feGaussianBlur stdDeviation='26' />
        </filter>
        <filter id='n3-blur-md' x='-30%' y='-30%' width='160%' height='160%'>
          <feGaussianBlur stdDeviation='9' />
        </filter>
      </defs>
      <path d={topPath(floor, -14)} fill='#000' opacity='0.5' filter='url(#n3-blur-lg)' />
      <path d={topPath(floor, 6)} fill='#000' opacity='0.45' filter='url(#n3-blur-md)' />
    </svg>
  )
}

// ───── assets/motionuikit/svg/syntra-depth-backdrop.tsx ─────
/**
 * Layers of quiet depth behind the stack: two panes of glass
 * standing behind. Very low contrast.
 */
const SyntraDepthBackdrop = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <linearGradient id='n3-glass' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#384252' stopOpacity='0.35' />
          <stop offset='1' stopColor='#384252' stopOpacity='0.05' />
        </linearGradient>
      </defs>

      <g fill='url(#n3-glass)' stroke='#384252' strokeWidth='1' opacity='0.6'>
        <rect width='290' height='250' rx='22' transform='matrix(0.866 -0.5 0 1 232 300)' />
        <rect width='290' height='250' rx='22' transform='matrix(0.866 0.5 0 1 520 150)' />
      </g>

    </svg>
  )
}

// ───── components/motionuikit/sections/syntra/config.ts ─────
// The dials: everything a designer is likely to tune lives here, in plain units.

const EASE = [0.22, 1, 0.36, 1] as const

const COPY = {
  th: {
    navLabel: 'เมนูหลัก',
    eyebrow: 'อู่ซ่อมรถ Toyota และทุกยี่ห้อ · ชลบุรี',
    headline: ['ซ่อมรถ Toyota', 'ครบวงจรโดย'],
    body: 'บริการซ่อมรถ Toyota โดยช่างผู้ชำนาญ ราคายุติธรรม รับประกันคุณภาพงาน',
    primaryCta: 'โทรเลย 089-247-2518',
    secondaryCta: 'ขอใบเสนอราคา',
    navCall: 'โทรเลย',
    menuCall: 'โทรเลย',
    navHome: 'AU.NONGTOTA หน้าแรก',
    menuOpen: 'เปิดเมนู',
    menuClose: 'ปิดเมนู',
    hintHover: 'ชี้เพื่อดูขั้นตอนการทำงาน',
    hintTap: 'แตะเพื่อดูขั้นตอนการทำงาน',
    hintClick: 'คลิกเพื่อดูขั้นตอนการทำงาน',
    showProcess: 'แสดงขั้นตอนการซ่อมของเรา',
    stagesLabel: 'ขั้นตอนการซ่อม 5 ขั้น',
    includes: 'ประกอบด้วย'
  },
  en: {
    navLabel: 'Primary',
    eyebrow: 'Toyota & all-brand car repair · Chonburi',
    headline: ['Complete Toyota', 'car repair by'],
    body: 'Professional Toyota repair services with fair prices and guaranteed quality',
    primaryCta: 'Call 089-247-2518',
    secondaryCta: 'Get a quote',
    navCall: 'Call now',
    menuCall: 'Call now',
    navHome: 'AU.NONGTOTA home',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    hintHover: 'Hover to see how we work',
    hintTap: 'Tap to see how we work',
    hintClick: 'Click to see how we work',
    showProcess: 'Show our repair process',
    stagesLabel: 'Our 5-step repair process',
    includes: 'Includes'
  }
}

const PRIMARY_HREF = 'tel:0892472518'
const SECONDARY_HREF = '#contact'

const NAV_LINKS = {
  th: [
    { label: 'บริการ', href: '#services' },
    { label: 'โปรโมชั่น', href: '#promotions' },
    { label: 'รีวิว', href: '#reviews' },
    { label: 'เกี่ยวกับเรา', href: '#about' },
    { label: 'ติดต่อ', href: '#contact' }
  ],
  en: [
    { label: 'Services', href: '#services' },
    { label: 'Promotions', href: '#promotions' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ]
}

const METRICS = {
  th: [
    { value: '10+', label: 'ปีประสบการณ์', icon: 'award' },
    { value: '1000+', label: 'ลูกค้าพึงพอใจ', icon: 'users' },
    { value: 'ของแท้', label: 'อะไหล่ Toyota', icon: 'shield' }
  ],
  en: [
    { value: '10+', label: 'Years experience', icon: 'award' },
    { value: '1000+', label: 'Happy customers', icon: 'users' },
    { value: 'Genuine', label: 'Toyota parts', icon: 'shield' }
  ]
} as const

const MOTION = {
  // Maximum tilt of the core toward the cursor, in degrees. Keep under ~4.
  tiltDegrees: 3.5,

  // How far the rings and dots slide against the core, in px. 0 = no depth.
  ringParallax: 12,
  backdropParallax: 5,

  // How visible the orbits stay while the stack is open. 0 = gone, 1 = unchanged.
  orbitOpenOpacity: 0.15
}

const ARTBOARD = 1000

type Tool = { icon: LucideIcon }

type StageData = {
  id: string
  tools: readonly Tool[]
  icon?: LucideIcon
  side: 'left' | 'right'
  main?: boolean
}

// The words on each stage card, by locale and in the same order as STAGES.
type StageText = { title: string; items: readonly string[]; tools: readonly string[]; tag?: string }

const STAGE_TEXT: { th: readonly StageText[]; en: readonly StageText[] } = {
  th: [
    {
      title: 'รับรถ',
      items: ['โทร 089-247-2518', 'ขอใบเสนอราคา', 'รถ Toyota ทุกรุ่น'],
      tools: ['โทร 089-247-2518', 'ขอใบเสนอราคา', 'รถ Toyota ทุกรุ่น']
    },
    {
      title: 'ตรวจเช็ค',
      items: ['เครื่องมือตรวจวิเคราะห์ล่าสุด', 'ซ่อมบำรุงและตรวจเช็คสภาพ'],
      tools: ['อุปกรณ์วินิจฉัยรุ่นล่าสุด', 'ซ่อมบำรุงและตรวจเช็คสภาพ']
    },
    {
      title: 'ซ่อมโดยช่างผู้ชำนาญ',
      items: ['เครื่องยนต์', 'ช่วงล่าง', 'ระบบไฟฟ้า'],
      tools: ['ประแจ', 'งานกลไก', 'ระบบไฟฟ้า'],
      tag: 'บริการหลัก'
    },
    {
      title: 'ตรวจคุณภาพ',
      items: ['อะไหล่แท้ Toyota', 'รับประกันงานซ่อม'],
      tools: ['อะไหล่แท้ Toyota', 'รับประกันงานซ่อม']
    },
    {
      title: 'ส่งมอบรถ',
      items: ['ราคาโปร่งใส', 'ไม่มีค่าใช้จ่ายแอบแฝง'],
      tools: ['ราคาโปร่งใส', 'ไม่มีค่าใช้จ่ายแอบแฝง']
    }
  ],
  en: [
    {
      title: 'Vehicle Intake',
      items: ['Call 089-247-2518', 'Get a quote', 'All Toyota models'],
      tools: ['Call 089-247-2518', 'Get a quote', 'All Toyota models']
    },
    {
      title: 'Diagnosis',
      items: ['Latest diagnostic equipment', 'Maintenance & check-up'],
      tools: ['Latest diagnostic equipment', 'Maintenance & check-up']
    },
    {
      title: 'Expert Repair',
      items: ['Engine', 'Suspension', 'Electrical'],
      tools: ['Wrench', 'Mechanical', 'Electrical'],
      tag: 'Core service'
    },
    {
      title: 'Quality Check',
      items: ['Genuine Toyota parts', 'Work guarantee'],
      tools: ['Genuine Toyota parts', 'Work guarantee']
    },
    {
      title: 'Handover',
      items: ['Transparent pricing', 'No hidden fees'],
      tools: ['Transparent pricing', 'No hidden fees']
    }
  ]
}

/**
 * The exploded view, bottom to top: the car comes in at the bottom plate and leaves repaired at the
 * top. Each stage names the tool icons shown on its card (see stage-card-body) and its own icon.
 */
const STAGES: readonly StageData[] = [
  {
    id: 'intake',
    tools: [{ icon: Phone }, { icon: ClipboardList }, { icon: Car }],
    icon: ClipboardList,
    side: 'right'
  },
  {
    id: 'diagnosis',
    tools: [{ icon: Gauge }, { icon: Search }],
    icon: Gauge,
    side: 'left'
  },
  {
    id: 'repair',
    tools: [{ icon: Wrench }, { icon: Cog }, { icon: Zap }],
    side: 'right',
    main: true
  },
  {
    id: 'quality',
    tools: [{ icon: BadgeCheck }, { icon: ShieldCheck }],
    icon: ShieldCheck,
    side: 'left'
  },
  {
    id: 'handover',
    tools: [{ icon: Receipt }, { icon: KeyRound }],
    icon: KeyRound,
    side: 'right'
  }
]

type Stage = StageData

// The repair stage is the main one: its card carries a "Core service" tag and its tools on a row of their own.
const isMain = (stage: Stage) => Boolean(stage.main)

const EXPLODE = {
  // Spring that drives the whole reveal. Lower stiffness = slower, softer; higher damping = less settle.
  spring: { stiffness: 105, damping: 25, mass: 1 },

  // Distance between neighbouring plates once apart, in artboard units. Larger = a taller stack.
  gap: 94,

  // How far the AI plate rides above the rest of the stack, in artboard units.
  aiLift: 12,

  // Height of the top plate's face when apart. Raise to move the whole stack down.
  topPlateY: 230,

  // Later plates start a beat behind the AI plate. 0 = all move together; ~0.1 = a clear ripple.
  stagger: 0.05,

  /**
   * Size of each plate when apart, bottom to top, as a fraction of its stacked size.
   * Chosen so every plate's corner sits about the same distance from the centre, which gives
   * every card-to-plate connector the same length. Kept under 1 at the bottom so they clear the cards.
   */
  scales: [0.63, 0.62, 0.7, 1.07, 1.06]
}

/**
 * The stage cards, positioned in percentages of the visual's width per side. The inner edge
 * (edge + width) must clear the opened plates' corners (see EXPLODE.scales); a negative edge
 * overhangs the visual, which only the left side has room for, so it holds the longest title.
 */
const STAGE_CARDS = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },

  /**
   * Cards only show while the stack is open. They start this many px toward the core and ease
   * out to this many px past their spot.
   */
  restInset: 10,
  outward: 2,

  // Seconds for a bead to run from a card to its plate while the stack is open.
}

// ───── components/motionuikit/sections/syntra/explode-layout.ts ─────
/**
 * The five plates, one per stage, bottom to top, cut from the three stacked slabs so that,
 * together, they are the resting object exactly: the base is two plates, the mid slab is the AI
 * plate, the cap is two.
 */
const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 }
]

const AI_PLATE = 2

// Where each plate's top face sits once apart, and how far it travels to get there.
const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) => EXPLODE.topPlateY + (PLATE_SLABS.length - 1 - i) * EXPLODE.gap - (i === AI_PLATE ? EXPLODE.aiLift : 0)
)

const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top)

const clamp = (v: number) => Math.min(1, Math.max(0, v))

// Progress of one plate, 0 stacked to 1 apart. The AI plate leads; the rest follow at a stagger.
const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger

  return clamp((p - delay) / (1 - delay))
}

const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p)
const plateScale = (i: number, p: number) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p)

// Screen x of a plate's left/right corner tip once apart (rounded corners pull the tip in).
const tipOffset = (i: number) => {
  const { half, radius } = PLATE_SLABS[i]

  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i]
}

const tipX = (i: number, side: 'left' | 'right') => CX + (side === 'right' ? 1 : -1) * tipOffset(i)

// Screen y of the side corners (half way down the plate) once apart.
const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2

// ───── assets/motionuikit/svg/syntra-exploded-core.tsx ─────
const clamp2 = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Extra side thickness each plate grows once it is apart, bottom to top. The thin cap plates gain
 * the most; at rest it is zero, so the stack still matches the resting object exactly.
 */
const SKIRT = [0, 4, 0, 10, 10]

type PlateProps = {
  index: number
  progress: MotionValue<number>
  children: ReactNode
}

const Plate = ({ index, progress, children }: PlateProps) => {
  // Hooks
  const y = useTransform(progress, v => plateY(index, v))
  const scale = useTransform(progress, v => plateScale(index, v))
  const apart = useTransform(progress, v => plateProgress(index, v))
  const shadow = useTransform(apart, v => v * 0.4)

  // Vars
  const slab = PLATE_SLABS[index]
  const skirt = SKIRT[index]

  return (
    <m.g style={{ y, scale }}>
      {/* A soft shadow the plate casts on the one below it as they part. */}
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill='#000'
          filter='url(#n3-blur-spill)'
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  )
}

type PlateNumberProps = { slab: SlabType; n: number; main?: boolean }

/**
 * The stage number engraved into a plate's top face near its front corner, laid flat in the
 * surface so it reads as part of the metal: a soft groove with light catching its lower lip.
 */
const PlateNumber = ({ slab, n, main = false }: PlateNumberProps) => {
  // Vars
  const k = slab.half * 0.56
  const [x, y] = project(k, k, CX, slab.top)
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`
  const label = String(n).padStart(2, '0')

  const text = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fontSize: 25,
    fontWeight: 500,
    letterSpacing: 2.5
  }

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text {...text} transform={`translate(0 0.9) ${plane}`} fill='#FFFFFF' opacity='0.1'>
        {label}
      </text>
      <text {...text} transform={plane} fill={main ? '#f87171' : '#6b7585'}>
        {label}
      </text>
    </g>
  )
}

// A little light coming up on the AI plate: a ring and core in its plane.
const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
  // Hooks
  const on = useTransform(progress, v => clamp2((v - 0.5) / 0.4))
  const rim = useTransform(on, v => v * 0.9)
  const halo = useTransform(on, v => v * 0.55)
  const spill = useTransform(halo, v => v * 0.35)

  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <m.circle r='86' fill={RED} filter='url(#n3-blur-spill)' style={{ opacity: spill }} />
      <m.circle r='56' fill='none' stroke={RED} strokeWidth='1.4' style={{ opacity: rim }} />
      <m.circle r='38' fill='none' stroke={RED} strokeWidth='1' strokeDasharray='3 6' style={{ opacity: halo }} />
      <m.circle r='9' fill={RED} style={{ opacity: rim }} />
    </g>
  )
}

type SyntraExplodedCoreProps = SVGProps<SVGSVGElement> & { progress: MotionValue<number> }

/**
 * The core taken apart into its five stage plates, driven by `progress`. The AI plate's underglow
 * strengthens as the stack opens, on top of the resting glow.
 */
const SyntraExplodedCore = ({ progress, ...props }: SyntraExplodedCoreProps) => {
  // Hooks
  const strongGlow = useTransform(progress, v => clamp2((v - 0.4) / 0.5) * 0.6)

  // Vars
  const seam = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 }

  const inlay = (slab: (typeof PLATE_SLABS)[number]) => (
    <>
      <path d={topPath(slab, 19)} fill='url(#n3-inlay)' stroke='#4a5468' strokeWidth='1.2' />
      <path d={topPath(slab, 20.5)} fill='none' stroke='#fff' strokeWidth='1' strokeOpacity='0.12' />
    </>
  )

  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <CoreDefs />

      <Plate index={0} progress={progress}>
        <SlabBody slab={PLATE_SLABS[0]} />
        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[0]} n={1} />
        <FaceMark slab={BASE} side='right' u={0.5} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
        <FaceMark slab={BASE} side='right' u={0.58} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
        <FaceMark slab={BASE} side='right' u={0.66} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
        <FaceMark slab={BASE} side='left' u={0.32} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
        <FaceMark slab={BASE} side='left' u={0.4} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
      </Plate>

      <Plate index={1} progress={progress}>
        <SlabBody slab={PLATE_SLABS[1]} />
        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[1]} n={2} />
        <PanelLine slab={BASE} side='left' v={0.3} />
        <PanelLine slab={BASE} side='right' v={0.3} />
      </Plate>

      <Plate index={AI_PLATE} progress={progress}>
        <path d={topPath(MID, 4, CX, BASE.top - MID.top)} fill={RED} opacity='0.24' filter='url(#n3-blur-spill)' />
        <path d={bodyPath(seam)} fill={RED} opacity='0.6' filter='url(#n3-blur-glow)' />
        <m.path d={bodyPath(seam)} fill={RED} filter='url(#n3-blur-glow)' style={{ opacity: strongGlow }} />
        <path d={bodyPath(seam)} fill='url(#n3-seam)' />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} main />
        <PanelLine slab={MID} side='left' v={0.78} />
        <PanelLine slab={MID} side='right' v={0.78} />
        <FaceMark slab={MID} side='left' u={0.62} v={0.42} w={34} h={7.5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='left' u={0.34} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='left' u={0.42} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='right' u={0.44} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='right' u={0.52} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='right' u={0.68} v={0.42} w={22} h={4.5} fill='url(#n3-slot)' />
        <FaceMark slab={MID} side='left' u={0.2} v={0.42} w={7} h={2.6} fill={RED} glow />
        <Fastener slab={MID} x={0} y={-MID.half + 28} />
        <Fastener slab={MID} x={-MID.half + 28} y={0} />
        <Fastener slab={MID} x={MID.half - 28} y={0} />
        <Fastener slab={MID} x={0} y={MID.half - 28} />
        <AiEmphasis progress={progress} />
      </Plate>

      <Plate index={3} progress={progress}>
        <SlabBody slab={PLATE_SLABS[3]} />
        <SlabTop slab={PLATE_SLABS[3]} />
        {inlay(PLATE_SLABS[3])}
        <PlateNumber slab={PLATE_SLABS[3]} n={4} />
      </Plate>

      <Plate index={4} progress={progress}>
        <SlabBody slab={PLATE_SLABS[4]} />
        <SlabTop slab={PLATE_SLABS[4]} />
        {inlay(CAP)}
        <CoreLogo x={CX} y={CAP.top} />
      </Plate>
    </svg>
  )
}

// ───── assets/motionuikit/svg/syntra-orbital-system.tsx ─────
// Two faint orbit hairlines around the core.
const SyntraOrbitalSystem = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <g fill='none' stroke='#384252' strokeWidth='1'>
        <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity='0.4' />
        <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity='0.3' />
      </g>
    </svg>
  )
}

// ───── assets/motionuikit/svg/syntra-technical-backdrop.tsx ─────
/**
 * Construction geometry behind the core: two hairline axes, quiet enough that the eye only finds
 * them on a second look.
 */
const SyntraTechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <linearGradient id='n3-axis-v' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#4a5468' stopOpacity='0' />
          <stop offset='0.5' stopColor='#4a5468' stopOpacity='0.45' />
          <stop offset='1' stopColor='#4a5468' stopOpacity='0' />
        </linearGradient>
        <linearGradient id='n3-axis-h' x1='0' y1='0' x2='1' y2='0'>
          <stop offset='0' stopColor='#4a5468' stopOpacity='0' />
          <stop offset='0.5' stopColor='#4a5468' stopOpacity='0.7' />
          <stop offset='1' stopColor='#4a5468' stopOpacity='0' />
        </linearGradient>
      </defs>

      <rect x={CX - 0.5} y='110' width='1' height='780' fill='url(#n3-axis-v)' />
      <rect x='70' y={CY - 0.5} width='860' height='1' fill='url(#n3-axis-h)' />

    </svg>
  )
}

// ───── components/motionuikit/sections/syntra/stage-card-body.tsx ─────
type ToolIconsProps = { tools: readonly Tool[]; labels: readonly string[]; includes: string; tiles: boolean; className?: string }

// The tools behind a stage, as lucide icons. The main stage sets them in small tiles.
const ToolIcons = ({ tools, labels, includes, tiles, className }: ToolIconsProps) => {
  return (
    <div className={cn('n3-stage-tools flex shrink-0 items-center', tiles ? 'gap-[0.45em]' : 'gap-[0.3em]', className)}>
      {tools.map(({ icon: Icon }, i) =>
        tiles ? (
          <span
            key={i}
            className='bg-(color:--color-n3-page) border-(color:--color-n3-line) grid size-[2.15em] place-items-center rounded-[0.6em] border'
          >
            <Icon className='text-(color:--color-n3-grey) size-[1.2em]' strokeWidth={1.75} aria-hidden />
          </span>
        ) : (
          <Icon key={i} className='text-(color:--color-n3-grey) size-[1.3em]' strokeWidth={1.75} aria-hidden />
        )
      )}
      <span className='sr-only'>
        {includes}: {Array.from(new Set(labels)).join(', ')}
      </span>
    </div>
  )
}

/**
 * A two-row grid: number and stage icon each centred in a box one line tall, so they line up
 * with their text, and the tool icons on the right. The main stage swaps its icon for a tag
 * and puts its tools on their own row. Sized in em, so the card scales with its font size.
 */
const StageCardBody = ({ index }: { index: number }) => {
  // Vars
  const t = useT(COPY)
  const text = useT(STAGE_TEXT)[index]
  const stage = STAGES[index]
  const main = isMain(stage)
  const Icon = stage.icon

  return (
    <div className='grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]'>
      {/* One title line tall (1.05em type at 1.25 leading), in this span's own 0.8em units. */}
      <span className='text-(color:--color-n3-grey) col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium tabular-nums'>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className={cn(
          'col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]',
          main && 'col-span-2'
        )}
      >
        <p className='text-(color:--color-n3-ink) text-[1.05em] leading-[1.25] font-semibold'>{text.title}</p>
        {main && text.tag && (
          <span className='text-(color:--color-n3-accent-text) shrink-0 text-[0.78em] font-semibold'>
            {text.tag}
          </span>
        )}
      </div>

      {/* Outputs' first line: 0.88em type at 1.45 leading. */}
      {Icon && (
        <span className='col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center'>
          <Icon className='text-(color:--color-n3-grey) size-[1.25em]' strokeWidth={1.75} aria-hidden />
        </span>
      )}
      <div className={cn('col-start-2 row-start-2 mt-[0.4em]', main && 'col-span-2')}>
        <p className='text-(color:--color-n3-grey) text-[0.88em] leading-[1.45]'>{text.items.join(' · ')}</p>
        {main && (
          <ToolIcons
            tools={stage.tools}
            labels={text.tools}
            includes={t.includes}
            tiles
            className='mt-[0.75em] justify-end'
          />
        )}
      </div>

      {!main && (
        <ToolIcons
          tools={stage.tools}
          labels={text.tools}
          includes={t.includes}
          tiles={false}
          className='col-start-3 row-span-2 row-start-1 self-center'
        />
      )}
    </div>
  )
}

// ───── components/motionuikit/sections/syntra/stage-cards.tsx ─────
const pct = (n: number) => `${(n / ARTBOARD) * 100}%`

// Cards ease away from the core: left cards to the left, right cards to the right.
const cardDirection = (index: number) => (STAGES[index].side === 'left' ? -1 : 1)

type StageCardProps = {
  index: number
  progress: MotionValue<number>
  open: boolean
  lit: boolean
  onHover: (index: number | null) => void
}

// One stage card beside its plate. Hidden at rest; it fades in and eases outward as the stack opens.
const StageCard = ({ index, progress, open, lit, onHover }: StageCardProps) => {
  // Hooks
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1])

  const x = useTransform(
    progress,
    [0, 1],
    [-cardDirection(index) * STAGE_CARDS.restInset, cardDirection(index) * STAGE_CARDS.outward]
  )

  // Vars
  const stage = STAGES[index]
  const { edge, width } = STAGE_CARDS[stage.side]
  const left = stage.side === 'left' ? edge : 100 - edge - width

  const handlePointerEnter = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') onHover(index)
  }

  const handlePointerLeave = () => {
    onHover(null)
  }

  return (
    <li
      style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
      className='absolute -translate-y-1/2'
    >
      <m.div
        style={{ opacity, x }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cn(
          'n3-stage-card px-[0.9em] py-[0.85em]',
          open && 'pointer-events-auto',
          lit && 'n3-stage-card-lit'
        )}
      >
        <StageCardBody index={index} />
      </m.div>
    </li>
  )
}

type StageCardsProps = {
  progress: MotionValue<number>
  open: boolean
  hovered: number | null
  onHover: (index: number | null) => void
}

/**
 * The five stages as floating cards beside their plates, from tablet up. Font size follows the
 * visual's width (cqw), so the cards keep their place against the plates at every size.
 */
const StageCards = ({ progress, open, hovered, onHover }: StageCardsProps) => {
  const t = useT(COPY)

  return (
    <ul
      aria-label={t.stagesLabel}
      aria-hidden={!open}
      className='pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block short:hidden'
    >
      {STAGES.map((stage, i) => (
        <StageCard key={stage.id} index={i} progress={progress} open={open} lit={hovered === i} onHover={onHover} />
      ))}
    </ul>
  )
}

// ───── assets/motionuikit/svg/syntra-stage-connector.tsx ─────
/**
 * plate: x of the plate's corner tip; card: x of the card's inner edge; y: the line's height.
 * All in artboard units.
 */
type SyntraStageConnectorProps = {
  className?: string
  plate: number
  card: number
  y: number
  side: 'left' | 'right'
  main: boolean
  lit: boolean
  progress: MotionValue<number>
}

// Where the line meets the plate's corner and the card's node, in artboard units.
const lineEnds = (plate: number, card: number, side: 'left' | 'right') => {
  const dir = side === 'right' ? 1 : -1

  return { plateX: plate + dir * 7, nodeX: card - dir * 10 }
}

// Card → red node → hairline → the corner of its plate.
const SyntraStageConnector = ({ plate, card, y, side, main, lit, progress, className }: SyntraStageConnectorProps) => {
  // Hooks
  const show = useTransform(progress, [0.55, 0.9], [0, 1])

  // Vars
  const { plateX, nodeX } = lineEnds(plate, card, side)

  return (
    <m.svg aria-hidden viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`} style={{ opacity: show }} className={className}>
      <line x1={plateX} x2={nodeX} y1={y} y2={y} stroke='#4a5468' strokeWidth='1' />
      <m.line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke={RED}
        strokeWidth='1.2'
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={plateX} cy={y} r='2.6' fill='#6b7585' />
      <circle cx={nodeX} cy={y} r={main ? 4.4 : 3.6} fill={RED} />
    </m.svg>
  )
}

// ───── components/motionuikit/sections/syntra/stage-connectors.tsx ─────
type StageConnectorsProps = {
  progress: MotionValue<number>
  hovered: number | null
}

// Hairlines from each card to its plate, from tablet up. They tilt with the stack.
const StageConnectors = ({ progress, hovered }: StageConnectorsProps) => {
  return (
    <div className='pointer-events-none absolute inset-0 hidden md:block short:hidden'>
      {STAGES.map((stage, i) => {
        const { edge, width } = STAGE_CARDS[stage.side]
        const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10

        return (
          <SyntraStageConnector
            key={stage.id}
            plate={tipX(i, stage.side)}
            card={cardEdge}
            y={cornerY(i)}
            side={stage.side}
            main={isMain(stage)}
            lit={hovered === i}
            progress={progress}
            className='pointer-events-none absolute inset-0 size-full overflow-visible'
          />
        )
      })}
    </div>
  )
}

// ───── components/motionuikit/sections/syntra/stage-list.tsx ─────
// On a phone the visual is too narrow for cards beside it, so they sit below it as a grid.
const StageList = ({ reduce }: { reduce: boolean }) => {
  const t = useT(COPY)

  return (
    <m.ul
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
      aria-label={t.stagesLabel}
      className='n3-stage-list m-0 grid list-none grid-cols-1 gap-2 p-0 text-[15px] sm:grid-cols-2 md:hidden short:col-span-2 short:grid short:grid-cols-3'
    >
      {STAGES.map((stage, i) => (
        <li key={stage.id} className='n3-stage-card px-[1.05em] py-[0.95em]'>
          <StageCardBody index={i} />
        </li>
      ))}
    </m.ul>
  )
}

// ───── components/motionuikit/sections/syntra/core-visual.tsx ─────
type ParallaxLayerProps = {
  x: MotionValue<number>
  y: MotionValue<number>
  reach: number
  children: ReactNode
}

// Each layer slides against the pointer by a different amount, which is what reads as depth.
const ParallaxLayer = ({ x, y, reach, children }: ParallaxLayerProps) => {
  // Hooks
  const tx = useTransform(x, v => v * reach)
  const ty = useTransform(y, v => v * reach)

  return (
    <m.div style={{ x: tx, y: ty }} className='pointer-events-none absolute inset-0'>
      {children}
    </m.div>
  )
}

type TiltedProps = {
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  children: ReactNode
}

// The tilt toward the cursor, shared by every layer that moves with the stack.
const Tilted = ({ rotateX, rotateY, children }: TiltedProps) => {
  return (
    <div className='pointer-events-none absolute inset-0 [perspective:1400px]'>
      <m.div style={{ rotateX, rotateY }} className='absolute inset-0'>
        <div className='absolute inset-0'>{children}</div>
      </m.div>
    </div>
  )
}

const CoreVisual = () => {
  const t = useT(COPY)

  // States
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)

  // Refs
  const pointerType = useRef('mouse')

  // Hooks
  const reduce = usePrefersReducedMotion()

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 })
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 })
  const rotateY = useTransform(x, v => v * MOTION.tiltDegrees)

  // 0 = stacked, 1 = apart. One spring drives the plates, connectors, cards and shadow together.
  const target = useMotionValue(0)
  const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring)

  // While it is open the stack also leans back a little more, which is where the extra depth comes from.
  const rotateX = useTransform([y, progress], ([v, p]: number[]) => v * -MOTION.tiltDegrees + p * 4)
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0])
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1])
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55])

  // The orbits step back while the stack is open, so the plates and cards have the stage.
  const orbitOpacity = useTransform(progress, [0, 0.6], [1, MOTION.orbitOpenOpacity])

  // The hint under the core bows out as soon as the stack starts to open.
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0])

  useEffect(() => {
    target.set(open ? 1 : 0)
  }, [open, target])

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return

    const box = e.currentTarget.getBoundingClientRect()

    px.set(((e.clientX - box.left) / box.width - 0.5) * 2)
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2)
  }

  const handlePointerLeave = () => {
    px.set(0)
    py.set(0)
    setOpen(false)
  }

  // Hovering a card lights its connector and opens the stack, the same as hovering the core.
  const handleCardHover = (index: number | null) => {
    setHovered(index)
    if (index !== null) setOpen(true)
  }

  const handleCorePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = e.pointerType
  }

  const handleCorePointerEnter = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && !reduce) setOpen(true)
  }

  // A mouse opens it by hovering the core. Touch and keyboard have no hover, so they toggle instead.
  const handleCoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 || pointerType.current !== 'mouse' || reduce) setOpen(v => !v)
  }

  const handleCoreBlur = () => {
    setOpen(false)
  }

  return (
    <LazyMotion features={domAnimation}>
      <>
        {/* Fades and scales in with CSS (n3-enter), from the first paint rather than after hydration. */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className='n3-enter @container relative mx-auto aspect-square w-full max-w-[400px] md:max-w-[840px] short:max-w-[min(100%,calc(100dvh_-_var(--site-header-h)_-_2rem))] lg:mx-0 lg:w-[104%] lg:max-w-none'
        >
          <div className='absolute inset-0'>
            <div aria-hidden className='n3-halo pointer-events-none absolute inset-[6%]' />

            <div className='n3-fade-edge absolute inset-0'>
              <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
                <SyntraDepthBackdrop className='absolute inset-0 size-full overflow-visible' />
                <SyntraTechnicalBackdrop className='absolute inset-0 size-full overflow-visible' />
              </ParallaxLayer>
            </div>

            {/**
             * The orbits sit outside the faded layer: the outer ring runs past the visual's box, and a
             * mask would cut it off there.
             */}
            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div style={{ opacity: orbitOpacity }} className='absolute inset-0'>
                <SyntraOrbitalSystem className='absolute inset-0 size-full overflow-visible' />
              </m.div>
            </ParallaxLayer>

            <m.div style={{ opacity: shadowOpacity }} className='absolute inset-0'>
              <SyntraCoreShadow className='n3-core-shadow pointer-events-none absolute inset-0 size-full overflow-visible' />
            </m.div>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <m.div style={{ opacity: restOpacity }} className='absolute inset-0'>
                <SyntraCoreObject className='absolute inset-0 size-full overflow-visible' />
              </m.div>
              <m.div style={{ opacity: explodedOpacity }} className='absolute inset-0'>
                <SyntraExplodedCore progress={progress} className='absolute inset-0 size-full overflow-visible' />
              </m.div>
              <StageConnectors progress={progress} hovered={hovered} />
            </Tilted>

            {/* The cards ride the same tilt in a layer of their own. */}
            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <StageCards progress={progress} open={open} hovered={hovered} onHover={handleCardHover} />
            </Tilted>
          </div>

          {/* A quiet invitation under the core. Touch screens have no hover, so they are told to tap. */}
          <m.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className='text-(color:--color-n3-grey) pointer-events-none absolute top-[84%] left-1/2 m-0 hidden -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap md:flex short:hidden'
          >
            <MousePointer2 className='size-3.5' strokeWidth={1.75} />
            <span className='[@media(hover:none)]:hidden motion-reduce:hidden'>{t.hintHover}</span>
            <span className='hidden [@media(hover:none)]:inline motion-reduce:hidden'>{t.hintTap}</span>
            <span className='hidden motion-reduce:inline'>{t.hintClick}</span>
          </m.p>

          <button
            type='button'
            aria-expanded={open}
            aria-label={t.showProcess}
            onPointerDown={handleCorePointerDown}
            onPointerEnter={handleCorePointerEnter}
            onClick={handleCoreClick}
            onBlur={handleCoreBlur}
            className='focus-visible:outline-(color:--color-n3-accent) absolute top-[30%] left-[22%] h-[44%] w-[56%] cursor-default rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4'
          />
        </div>
        <StageList reduce={reduce} />
      </>
    </LazyMotion>
  )
}

// ───── components/motionuikit/sections/syntra/hero-copy.tsx ─────
const ICONS = { award: Award, users: Users, shield: ShieldCheck }

/**
 * The rise is a CSS animation (n3-rise in BLOCK_CSS), so the copy plays in from the first paint
 * rather than after hydration.
 */
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } })

const HeroCopy = () => {
  const t = useT(COPY)
  const metrics = useT(METRICS)

  return (
    <div className='flex flex-col justify-center'>
      <p
        {...rise(0.1)}
        className='n3-rise text-(color:--color-n3-grey) flex items-center gap-3 text-sm leading-snug font-medium'
      >
        <span aria-hidden className='bg-(color:--color-n3-accent) size-2 shrink-0 rounded-full' />
        {t.eyebrow}
      </p>

      <h1 id='n3-title' {...rise(0.18)} className='n3-rise n3-h1 text-(color:--color-n3-ink) mt-5 font-medium sm:mt-7 short:mt-3'>
        {t.headline.map(line => (
          <span key={line} className='block'>
            {line}
          </span>
        ))}
        <span className='n3-brand-line text-(color:--color-n3-accent) block'>
          <BrandName />
        </span>
      </h1>

      <div {...rise(0.3)} className='n3-rise text-(color:--color-n3-grey) mt-5 max-w-[30rem] text-[16px] leading-[1.7] sm:mt-7 short:mt-3 short:text-[15px] lg:text-[18px]'>
        <p>{t.body}</p>
      </div>

      <div {...rise(0.4)} className='n3-rise mt-7 flex flex-wrap items-center gap-3 sm:mt-9 short:mt-5'>
        <a
          href={PRIMARY_HREF}
          className='n3-btn-primary focus-visible:outline-(color:--color-n3-ink) inline-flex h-12 items-center gap-2.5 rounded-lg px-6 text-[16px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          <Phone className='size-4' strokeWidth={2} aria-hidden />
          {t.primaryCta}
        </a>
        <a
          href={SECONDARY_HREF}
          className='n3-btn-secondary border-(color:--color-n3-line) text-(color:--color-n3-ink) focus-visible:outline-(color:--color-n3-accent) inline-flex h-12 items-center gap-2.5 rounded-lg border px-6 text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          <Wrench className='size-4' strokeWidth={1.8} aria-hidden />
          {t.secondaryCta}
        </a>
      </div>

      <dl {...rise(0.58)} className='n3-rise mt-10 grid grid-cols-3 sm:flex sm:items-stretch short:mt-6 lg:mt-20'>
        {metrics.map(({ value, label, icon }, i) => {
          const Icon = ICONS[icon]

          return (
            <div
              key={label}
              className={cn(
                'flex flex-col items-start gap-2 pr-3 sm:flex-row sm:items-center sm:gap-3 sm:pr-8',
                i > 0 && 'border-(color:--color-n3-line) border-l pl-4 sm:pl-8'
              )}
            >
              <Icon className='text-(color:--color-n3-grey) size-6 shrink-0' strokeWidth={1.75} aria-hidden />
              <div className='flex flex-col-reverse'>
                <dt className='text-(color:--color-n3-grey) text-[13px] leading-5 sm:whitespace-nowrap'>{label}</dt>
                <dd className='text-(color:--color-n3-ink) text-[15px] leading-5 font-semibold tabular-nums'>{value}</dd>
              </div>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

// ───── assets/motionuikit/svg/syntra-floor-grid.tsx ─────
// One diamond of the isometric floor: the same 30° axes the core is drawn on, 48px along each edge.
const CELL = { w: 84, h: 48 }

/**
 * The floor grid behind the whole hero, as a repeating pattern. Where it shows is decided by the
 * CSS masks in BLOCK_CSS.
 */
type SyntraFloorGridProps = SVGProps<SVGSVGElement> & { id: string; stroke?: string; strokeWidth?: number }

const SyntraFloorGrid = ({ id, stroke = '#384252', strokeWidth = 0.8, ...props }: SyntraFloorGridProps) => {
  return (
    <svg aria-hidden width='100%' height='100%' {...props}>
      <defs>
        <pattern id={id} width={CELL.w} height={CELL.h} patternUnits='userSpaceOnUse'>
          <path
            d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
            fill='none'
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </pattern>
      </defs>
      <rect width='100%' height='100%' fill={`url(#${id})`} />
    </svg>
  )
}

// ───── components/motionuikit/sections/syntra/hero-floor.tsx ─────
/** The workshop floor: a faint static grid behind the whole hero. */
const HeroFloor = () => {
  return (
    <div aria-hidden className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
      <SyntraFloorGrid id='n3-floor-cell' className='n3-floor absolute inset-0' />
    </div>
  )
}

// ───── components/motionuikit/sections/syntra/hero.tsx ─────
const Hero = ({ id }: { id: string }) => {
  return (
    <section id={id} aria-labelledby='n3-title' className='n3-hero relative isolate overflow-x-clip'>
      <HeroFloor />
      <div className='n3-frame mx-auto grid max-w-360 items-center gap-6 pt-6 pb-12 short:grid-cols-2 short:gap-x-8 short:gap-y-6 short:pt-4 short:pb-10 lg:min-h-[inherit] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-10 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-20'>
        <HeroCopy />
        <CoreVisual />
      </div>
    </section>
  )
}

// ───── components/motionuikit/sections/syntra/navbar.tsx ─────
const Navbar = ({ id }: { id: string }) => {
  const t = useT(COPY)
  const links = useT(NAV_LINKS)

  // States
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Refs
  const wrapRef = useRef<HTMLDivElement>(null)

  // Hooks
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /**
   * The hero fills what the nav leaves, so the nav's real height (wrapper included) is measured,
   * and re-measured whenever it wraps, resizes or the web font lands.
   */
  useEffect(() => {
    const el = wrapRef.current
    const root = el?.closest<HTMLElement>('.n3-root')

    if (!el || !root) return

    const measure = () => root.style.setProperty('--n3-nav-space', `${el.getBoundingClientRect().height}px`)
    const observer = new ResizeObserver(measure)

    measure()
    observer.observe(el)
    document.fonts?.ready.then(measure)

    return () => observer.disconnect()
  }, [])

  const handleMenuToggle = () => {
    setOpen(v => !v)
  }

  const handleMenuClose = () => {
    setOpen(false)
  }

  return (
    <LazyMotion features={domAnimation}>
      <header ref={wrapRef} className='n3-drop sticky top-0 z-50'>
        <div className={cn('n3-nav-bar', (scrolled || open) && 'n3-nav-bar-scrolled')}>
          <nav
            aria-label={t.navLabel}
            className='n3-frame mx-auto flex h-18 max-w-360 items-center justify-between lg:h-24'
          >
            <a href={`#${id}`} aria-label={t.navHome} className='text-(color:--color-n3-ink) flex items-center'>
              <BrandLogo />
            </a>

            <ul className='hidden items-center gap-8 lg:flex'>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className='text-(color:--color-n3-ink) hover:text-(color:--color-n3-accent-text) focus-visible:text-(color:--color-n3-accent-text) inline-flex items-center py-2 text-[16px] transition-colors duration-200 focus-visible:outline-none'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className='flex items-center gap-2 sm:gap-4'>
              <a
                href={PRIMARY_HREF}
                className='n3-btn-primary focus-visible:outline-(color:--color-n3-ink) inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-12 sm:px-6 sm:text-[16px]'
              >
                <Phone className='size-4' strokeWidth={2} aria-hidden />
                {t.navCall}
              </a>
              <div className='hidden lg:block'>
                <LanguageSwitcher size='sm' />
              </div>
              <button
                type='button'
                aria-label={open ? t.menuClose : t.menuOpen}
                aria-expanded={open}
                aria-controls='n3-mobile-menu'
                onClick={handleMenuToggle}
                className='text-(color:--color-n3-ink) grid size-11 place-items-center rounded-lg lg:hidden'
              >
                {open ? <X className='size-5' strokeWidth={1.6} /> : <Menu className='size-5' strokeWidth={1.6} />}
              </button>
            </div>
          </nav>

          <AnimatePresence initial={false}>
            {open && (
              <m.div
                id='n3-mobile-menu'
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className='n3-frame pb-5 lg:hidden'
              >
                <ul className='border-(color:--color-n3-line) flex flex-col border-t pt-2'>
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={handleMenuClose}
                        className='text-(color:--color-n3-ink) flex h-12 items-center text-[16px]'
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={PRIMARY_HREF}
                      onClick={handleMenuClose}
                      className='text-(color:--color-n3-accent-text) flex h-12 items-center gap-2 text-[16px] font-semibold'
                    >
                      <Phone className='size-4' strokeWidth={2} aria-hidden />
                      {t.menuCall}
                    </a>
                  </li>
                  <li className='flex h-12 items-center'>
                    <LanguageSwitcher size='sm' />
                  </li>
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </LazyMotion>
  )
}

// ───── components/motionuikit/sections/syntra/index.tsx ─────
// With the site's own fixed header above, the hero reserves that header's height instead of drawing a nav.
const headerSpaceVars = {
  '--n3-nav-space': 'var(--site-header-h, 80px)',
  paddingTop: 'var(--site-header-h, 80px)'
} as CSSProperties

type CoreHeroProps = {
  showNav?: boolean
  id?: string
  className?: string
}

const CoreHeroBase = ({ showNav = true, id = 'top', className }: CoreHeroProps) => {
  return (
    <div
      style={showNav ? undefined : headerSpaceVars}
      className={cn(
        'n3-root n3-bg font-(family-name:--font-n3-sans) text-(color:--color-n3-ink) w-full antialiased',
        className
      )}
    >
      {showNav && <Navbar id={id} />}
      <Hero id={id} />
    </div>
  )
}

// Demo page: the hero with its own navbar.
const CoreHero = (props: CoreHeroProps) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: BLOCK_CSS }} />
    <CoreHeroBase {...props} />
  </>
)

// The site's hero: no navbar (the fixed site Header sits above it), anchor id 'home'.
export const SyntraHero = ({ showNav = false, id = 'home', className }: CoreHeroProps) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: BLOCK_CSS }} />
    <CoreHeroBase showNav={showNav} id={id} className={className} />
  </>
)

export default CoreHero
