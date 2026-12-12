export type PublicReview = {
  id: string
  author: string
  authorUrl: string | null
  photoUrl: string | null
  rating: number
  text: string
  publishTime: string | null
  relativeTime: string | null
  reviewUrl: string | null
}

export type ReviewsPayload = {
  reviews: PublicReview[]
  rating: number | null
  totalRatings: number | null
  placeName: string | null
  placeUrl: string | null
  reviewsUrl: string | null
  fetchedAt: string | null
}
