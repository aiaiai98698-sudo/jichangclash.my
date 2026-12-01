import { brands } from '../data/brands'

export default {
  paths() {
    return brands.map((brand) => ({
      params: { slug: brand.slug },
    }))
  },
}
