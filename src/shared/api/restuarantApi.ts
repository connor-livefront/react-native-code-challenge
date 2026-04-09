import { foursquareApi } from './foursquareClient'
import { Restaurant } from '@shared/types/Restaurant'

interface FoursquareResponse {
  results: Restaurant[];
}

export const restaurantApi = {
  getRestaurants: () =>
    foursquareApi.get<FoursquareResponse>('/places/search?query=restaurants').then(r => r.data.results)
}
