'use client'

import * as React from 'react'
import { ExternalLink, Star } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { cn } from '@/lib/utils'
import type { PublicReview } from '@/lib/reviews-types'

export type ReviewLabels = {
  /** aria-label of the marquee region */
  region: string
  /** e.g. "ให้ 5 จาก 5 ดาว" */
  stars: (rating: number) => string
  /** e.g. "ดูบน Google Maps" */
  viewOnMaps: string
}

type Locale = 'th' | 'en'

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function formatRelative(iso: string, locale: Locale): string | null {
  const then = Date.parse(iso)
  if (Number.isNaN(then)) return null
  const diff = Date.now() - then
  const rtf = new Intl.RelativeTimeFormat(locale === 'th' ? 'th' : 'en', { numeric: 'auto' })
  const days = Math.floor(diff / DAY)
  if (days >= 365) return rtf.format(-Math.floor(days / 365), 'year')
  if (days >= 30) return rtf.format(-Math.floor(days / 30), 'month')
  if (days >= 7) return rtf.format(-Math.floor(days / 7), 'week')
  if (days >= 1) return rtf.format(-days, 'day')
  return rtf.format(-Math.max(0, Math.floor(diff / HOUR)), 'hour')
}

export function ReviewCard({
  review,
  labels,
  locale,
}: {
  review: PublicReview
  labels: ReviewLabels
  locale: Locale
}) {
  const { author, authorUrl, photoUrl, rating, text, publishTime, relativeTime, reviewUrl } = review

  // Depends on "now": computed after mount so SSR and hydration markup match.
  const [computed, setComputed] = React.useState<string | null>(null)
  React.useEffect(() => {
    setComputed(publishTime ? formatRelative(publishTime, locale) : null)
  }, [publishTime, locale])
  // Google's fallback text is Thai, so only show it to Thai users.
  const timeLabel = computed ?? (locale === 'th' ? relativeTime : null) ?? ''

  const body = text.trim()
  const initial = (Array.from(author.trim())[0] ?? '?').toUpperCase()
  const stars = Math.max(0, Math.min(5, Math.round(rating)))

  return (
    <figure className="flex h-full w-[280px] shrink-0 snap-start flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:w-[320px]">
      <figcaption className="flex items-center gap-3">
        <Avatar className="size-10">
          {photoUrl ? <AvatarImage src={photoUrl} alt="" referrerPolicy="no-referrer" /> : null}
          <AvatarFallback>{initial}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">
            {authorUrl ? (
              <a
                href={authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:underline"
              >
                {author}
              </a>
            ) : (
              author
            )}
          </p>
          {timeLabel && (
            <p className="text-xs text-muted-foreground" suppressHydrationWarning>
              {timeLabel}
            </p>
          )}
        </div>
      </figcaption>

      <span className="flex gap-0.5" role="img" aria-label={labels.stars(stars)}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            className={cn('size-4', i < stars ? 'fill-current text-amber-500' : 'text-muted-foreground/40')}
          />
        ))}
      </span>

      {body && (
        <blockquote className="text-sm leading-relaxed text-foreground line-clamp-5">{body}</blockquote>
      )}

      {reviewUrl && (
        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {labels.viewOnMaps}
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </figure>
  )
}

export function ReviewsMarquee({
  reviews,
  labels,
  locale,
  className,
}: {
  reviews: PublicReview[]
  labels: ReviewLabels
  locale: Locale
  className?: string
}) {
  if (reviews.length === 0) return null
  if (reviews.length < 3) {
    return (
      <div className={cn('flex flex-wrap justify-center gap-4 px-4', className)} role="region" aria-label={labels.region}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} labels={labels} locale={locale} />
        ))}
      </div>
    )
  }
  return (
    <InfiniteSlider reverse speed={28} speedOnHover={0} gap={16} ariaLabel={labels.region} className={className}>
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} labels={labels} locale={locale} />
      ))}
    </InfiniteSlider>
  )
}

export default ReviewsMarquee
