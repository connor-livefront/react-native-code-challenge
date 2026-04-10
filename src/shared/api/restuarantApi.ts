import { foursquareApi } from './foursquareClient'
import { Restaurant } from '@shared/types/Restaurant'

interface FoursquareResponse {
  results: Restaurant[];
}

export const restaurantApi = {
  getRestaurants: (latitude: number, longitude: number) =>
    foursquareApi.get<FoursquareResponse>('/places/search', {
      params: {
        query: 'restaurants',
        ll: `${latitude},${longitude}`,
        limit: 20,
      }
    })
    .then(r => r.data.results)
}