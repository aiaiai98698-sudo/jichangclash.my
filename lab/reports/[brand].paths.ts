import { performanceBrands } from '../../data/brands'

export default {
  paths() {
    return performanceBrands.map((brand) => ({
      params: { brand: brand.slug },
    }))
  },
}
