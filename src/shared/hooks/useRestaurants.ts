import { useQuery } from '@tanstack/react-query'
import { restaurantApi } from '../api/restuarantApi'

export function useRestaurants() {
  return useQuery({
    queryKey: ['/places/search?query=restaurants'],
    queryFn: restaurantApi.getRestaurants,
  });
}
