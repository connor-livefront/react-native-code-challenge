import { useQuery } from '@tanstack/react-query'
import { restaurantApi } from '../api/restuarantApi'

const livefrontCoordsPlaceholer = {
  lat: 45.00098188260979,
  long: -93.24457589149254
}

export function useRestaurants(latitude: number | null, longitude: number | null) {
  const lat = latitude || livefrontCoordsPlaceholer.lat
  const long = longitude || livefrontCoordsPlaceholer.long
  return useQuery({
    queryKey: ['restaurants', latitude, longitude],
    queryFn: () => restaurantApi.getRestaurants(lat, long)
  })
}
