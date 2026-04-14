import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import { useRestaurants } from '../useRestaurants';
import { restaurantApi } from '@shared/api/restuarantApi';
import { Restaurant } from '@shared/types/Restaurant';

jest.mock('@shared/api/restuarantApi');

jest.mock('../../api/foursquareClient', () => ({
  foursquareApi: {
    get: jest.fn(),
  },
}));

const mockApi = restaurantApi as jest.Mocked<typeof restaurantApi>;

function makeWrapper() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
}

describe('useRestaurants', () => {
  it('returns restaurants on success', async () => {
    mockApi.getRestaurants.mockResolvedValue(MOCK_RESTAURANTS);

    const { result } = renderHook(
      () => useRestaurants(44.9, -93.2),
      { wrapper: makeWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(MOCK_RESTAURANTS);
  });

  it('uses default coordinates when provided null', async () => {
    mockApi.getRestaurants.mockResolvedValue(MOCK_RESTAURANTS);

    const { result } = renderHook(
      () => useRestaurants(null, null),
      { wrapper: makeWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(MOCK_RESTAURANTS);
  });

  it('returns error state on failure', async () => {
    mockApi.getRestaurants.mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(
      () => useRestaurants(44.9, -93.2),
      { wrapper: makeWrapper() }
    );

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    fsq_place_id: '451543c3f964a520f8391fe3',
    name: 'Fat Lorenzos',
    latitude: 44.900682,
    longitude: -93.247846,
    distance: 853,
    date_created: '2006-09-23',
    date_refreshed: '2026-03-01',
    email: 'scott@fatlorenzos.com',
    tel: '(612) 822-2040',
    website: 'http://www.fatlorenzos.com',
    link: '/places/451543c3f964a520f8391fe3',
    placemaker_url: 'https://foursquare.com/placemakers/review-place/451543c3f964a520f8391fe3',
    store_id: '1',
    location: {
      address: '5600 Cedar Ave S',
      locality: 'Minneapolis',
      region: 'MN',
      postcode: '55417',
      country: 'US',
      formatted_address: '5600 Cedar Ave S, Minneapolis, MN 55417',
    },
    extended_location: {
      dma: 'Minneapolis-Saint Paul',
      census_block_id: '270530117041010',
    },
    categories: [
      {
        fsq_category_id: '4bf58dd8d48988d110941735',
        name: 'Italian Restaurant',
        short_name: 'Italian',
        plural_name: 'Italian Restaurants',
        icon: {
          prefix: 'https://ss3.4sqi.net/img/categories_v2/food/italian_',
          suffix: '.png',
        },
      },
    ],
    chains: [
      { fsq_chain_id: '5568e716a7c8a9cf8ec3669b' },
    ],
    related_places: {},
    social_media: {
      twitter: 'fatlorenzosmn',
    },
  },
];
