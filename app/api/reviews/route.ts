import { NextResponse } from 'next/server'
import type { PublicReview, ReviewsPayload } from '@/lib/reviews-types'

export const dynamic = 'force-dynamic'

interface GoogleReview {
  publishTime?: string
  relativePublishTimeDescription?: string
  rating?: number
  text?: { text?: string }
  originalText?: { text?: string }
  authorAttribution?: {
    displayName?: string
    uri?: string
    photoUri?: string
  }
  googleMapsUri?: string
}

interface GooglePlace {
  displayName?: { text?: string }
  rating?: number
  userRatingCount?: number
  googleMapsUri?: string
  googleMapsLinks?: { reviewsUri?: string }
  reviews?: GoogleReview[]
}

function safeUrl(value: string | undefined | null): string | null {
  if (!value) return null
  try {
    const u = new URL(value.startsWith("//") ? `https:${value}` : value)
    return u.protocol === 'https:' ? u.toString() : null
  } catch {
    return null
  }
}

const NO_STORE = { 'Cache-Control': 'no-store' }

export async function GET() {
  try {
    const apiKey = process.env.GOOGLE_API_KEY
    const placeId = process.env.GOOGLE_PLACE_ID

    if (!apiKey || !placeId) {
      return NextResponse.json(
        { error: 'Missing Google API configuration' },
        { status: 500, headers: NO_STORE }
      )
    }

    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=th`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask':
            'displayName,rating,userRatingCount,googleMapsUri,googleMapsLinks,reviews',
        },
        next: { revalidate: 21600, tags: ['google-reviews'] },
      }
    )

    if (!res.ok) {
      let errStatus = ''
      let reasons: string[] = []
      try {
        const body = (await res.json()) as {
          error?: { status?: string; details?: { reason?: string }[] }
        }
        errStatus = body.error?.status ?? ''
        reasons = (body.error?.details ?? [])
          .map((d) => d?.reason)
          .filter((r): r is string => typeof r === 'string')
      } catch {
        // body not JSON; log status only
      }
      console.error('Places API error', res.status, errStatus, reasons.join(','))
      return NextResponse.json({ error: 'upstream' }, { status: 502, headers: NO_STORE })
    }

    const data = (await res.json()) as GooglePlace

    const reviews: PublicReview[] = (data.reviews ?? []).map((r, i) => {
      const author = r.authorAttribution?.displayName ?? ''
      const id = r.publishTime ? `${r.publishTime}-${author}` : String(i)
      return {
        id,
        author,
        authorUrl: safeUrl(r.authorAttribution?.uri),
        photoUrl: safeUrl(r.authorAttribution?.photoUri),
        rating: r.rating ?? 0,
        text: r.originalText?.text ?? r.text?.text ?? '',
        publishTime: r.publishTime ?? null,
        relativeTime: r.relativePublishTimeDescription ?? null,
        reviewUrl: safeUrl(r.googleMapsUri),
      }
    })

    const payload: ReviewsPayload = {
      reviews,
      rating: data.rating ?? null,
      totalRatings: data.userRatingCount ?? null,
      placeName: data.displayName?.text ?? null,
      placeUrl: safeUrl(data.googleMapsUri),
      reviewsUrl: safeUrl(data.googleMapsLinks?.reviewsUri),
      fetchedAt: res.headers.get('date'),
    }

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=21600',
      },
    })
  } catch (error) {
    console.error(
      'Failed to fetch reviews:',
      error instanceof Error ? error.message : 'unknown error'
    )
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500, headers: NO_STORE }
    )
  }
}
