import { clients } from '../data/clients'

export default {
  paths() {
    return clients.map((client) => ({
      params: { slug: client.slug },
    }))
  },
}
