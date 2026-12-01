import { reviews } from '../data/reviews'

export default {
  paths() {
    return reviews.map((review) => ({
      params: { slug: review.slug },
    }))
  },
}
