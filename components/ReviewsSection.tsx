'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { ReviewsMarquee } from '@/components/ui/testimonials-6'
import { useLocale, useT } from '@/components/locale-provider'
import type { PublicReview, ReviewsPayload } from '@/lib/reviews-types'

const MAPS_FALLBACK_URL = 'https://maps.app.goo.gl/nR19gcYPqTNTmsj78'
const REFETCH_AFTER_MS = 30 * 60 * 1000

const copy = {
  th: {
    heading: 'รีวิวจากลูกค้า',
    subtitle: 'ลูกค้าของเราพูดถึงบริการซ่อมรถโตโยต้าของเราอย่างไร',
    region: 'รีวิวจากลูกค้า',
    stars: (n: number) => `ให้ ${n} จาก 5 ดาว`,
    viewOnMaps: 'ดูบน Google Maps',
    ratingLabel: 'คะแนนเฉลี่ย',
    summary: (total: number) => `${total.toLocaleString('th-TH')} รีวิว`,
    note: 'แสดงรีวิวที่เกี่ยวข้องที่สุดไม่เกิน 5 รายการ',
    seeAll: 'ดูรีวิวทั้งหมดบน Google Maps',
  },
  en: {
    heading: 'What our customers say',
    subtitle: 'See what our satisfied customers say about our Toyota repair services',
    region: 'Customer reviews',
    stars: (n: number) => `Rated ${n} out of 5`,
    viewOnMaps: 'View on Google Maps',
    ratingLabel: 'Average rating',
    summary: (total: number) => `${total.toLocaleString('en-US')} reviews`,
    note: 'Showing up to 5 most relevant reviews',
    seeAll: 'See all reviews on Google Maps',
  },
}

// Shown when the API has no reviews or fails.
const fallbackReviews: PublicReview[] = [
  {
    id: 'fallback-1',
    author: 'Lukkai Kamaar',
    text: 'ช่างที่นี้แก่ปัญหาตรงจุด รู้ต้นตอจริงที่สุดคะที่นี่',
    photoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjWxPx-92VSxVR4xdg0YC9Ssdov04Bpbhsd_gAxmbLCYtWT7Yx_mcg=w144-h144-p-rp-mo-br100',
  },
  {
    id: 'fallback-2',
    author: 'mangmoom Moommoom',
    text: '',
    photoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjUNmoiwyyCTl6tyAqArYhzABPzFd4i8vTykEwcFXvK9dSyHkcPePw=w144-h144-p-rp-mo-ba3-br100',
  },
  {
    id: 'fallback-3',
    author: 'Nikon Udomtaveesub',
    text: 'ทำงานเรียบร้อย ละเอียด',
    photoUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocLnTgBcO3VSQNWH1niQVm14LlTn1Yefi_0bVBKU07-x63c8zQ=w144-h144-p-rp-mo-br100',
  },
  {
    id: 'fallback-4',
    author: 'THANYALAK LL',
    text: 'ซ่อมดี ซ่อมไว หาจุดเสียตรงจุด ราคาย่อมเยา',
    photoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjUxzLNwbpsYCl5nbeghqphjst6_Rw82k5BCqQ40syn8axCp-lsQ=w144-h144-p-rp-mo-ba5-br100',
  },
].map((r) => ({
  authorUrl: null,
  rating: 5,
  publishTime: null,
  relativeTime: null,
  reviewUrl: null,
  ...r,
}))

export default function ReviewsSection() {
  const t = useT(copy)
  const { locale } = useLocale()
  const [apiReviews, setApiReviews] = useState<PublicReview[]>([])
  const [rating, setRating] = useState<number | null>(null)
  const [totalRatings, setTotalRatings] = useState<number | null>(null)
  const [reviewsUrl, setReviewsUrl] = useState<string | null>(null)
  const [placeUrl, setPlaceUrl] = useState<string | null>(null)
  const lastFetch = useRef(0)

  const load = useCallback(async () => {
    lastFetch.current = Date.now()
    try {
      const res = await fetch('/api/reviews')
      if (!res.ok) throw new Error(`reviews ${res.status}`)
      const data: ReviewsPayload = await res.json()
      setApiReviews(Array.isArray(data.reviews) ? data.reviews : [])
      if (data.rating != null) setRating(data.rating)
      if (data.totalRatings != null) setTotalRatings(data.totalRatings)
      if (data.reviewsUrl) setReviewsUrl(data.reviewsUrl)
      if (data.placeUrl) setPlaceUrl(data.placeUrl)
    } catch (err) {
      console.error('Error fetching Google reviews:', err)
      // keep whatever we had; empty list falls back to the static reviews
    }
  }, [])

  useEffect(() => {
    load()
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastFetch.current > REFETCH_AFTER_MS) {
        load()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [load])

  const isLive = apiReviews.length > 0
  const shown = isLive ? apiReviews : fallbackReviews
  const labels = useMemo(() => ({ region: t.region, stars: t.stars, viewOnMaps: t.viewOnMaps }), [t])
  const hasSummary = rating != null && rating > 0 && totalRatings != null && totalRatings > 0

  return (
    <section id="reviews" className="bg-background py-14 md:py-24 short:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 md:mb-12 short:mb-6 text-center">
          <Reveal>
            <h2 className={`mb-4 font-display text-3xl font-medium leading-snug text-foreground md:text-4xl ${locale === 'th' ? '' : 'tracking-[-0.02em]'}`}>
              {t.heading}
            </h2>
          </Reveal>
          <div className="section-divider mb-8" />
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{t.subtitle}</p>
        </div>
      </div>

      <Reveal>
        <ReviewsMarquee reviews={shown} labels={labels} locale={locale} />
      </Reveal>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 md:mt-8 short:mt-4 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-sm leading-relaxed text-muted-foreground">
          {hasSummary && (
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-current text-amber-500" aria-hidden="true" />
              <span className="sr-only">{t.ratingLabel} </span>
              <span className="tabular-nums text-foreground">{rating!.toFixed(1)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{t.summary(totalRatings!)}</span>
            </span>
          )}
          {isLive && <span>{t.note}</span>}
          <a
            href={reviewsUrl ?? placeUrl ?? MAPS_FALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            {t.seeAll}
          </a>
          <span className="whitespace-nowrap">
            <span translate="no" className="text-[#5E5E5E] dark:text-white">
              Google Maps
            </span>
          </span>
        </div>
      </div>
    </section>
  )
}
