import { foursquareApi } from './foursquareClient'
import { Restaurant } from '@shared/types/Restaurant'

export const restaurantApi = {
  getRestaurants: () =>
    foursquareApi.get<Restaurant[]>('/places/search?query=restaurants').then(r => r.data)
}
