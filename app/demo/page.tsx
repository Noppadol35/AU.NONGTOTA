import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CoreHero from '@/components/ui/syntra-hero'

export const metadata: Metadata = {
  title: 'AU.NONGTOTA hero demo',
  robots: { index: false, follow: false },
}

export default function DemoPage() {
  // Dev-only demo: not served in production
  if (process.env.NODE_ENV === 'production') notFound()
  return <CoreHero />
}
