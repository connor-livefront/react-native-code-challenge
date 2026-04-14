import { restaurantApi } from '../restuarantApi';
import { foursquareApi } from '../foursquareClient';

jest.mock('../foursquareClient', () => ({
  foursquareApi: {
    get: jest.fn(),
  },
}));

const mockGet = foursquareApi.get as jest.Mock;

const MOCK_RESTAURANTS = [
  {
    fsq_place_id: '123',
    name: 'Fat Lorenzos',
    categories: [{ name: 'Italian Restaurant' }],
    location: { formatted_address: '5600 Cedar Ave S, Minneapolis, MN 55417' },
  },
];

describe('restaurantApi', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns results array from response', async () => {
    mockGet.mockResolvedValue({ data: { results: MOCK_RESTAURANTS } });

    const result = await restaurantApi.getRestaurants(44.9, -93.2);

    expect(result).toEqual(MOCK_RESTAURANTS);
  });

  it('calls the correct endpoint with coordinates', async () => {
    mockGet.mockResolvedValue({ data: { results: [] } });

    await restaurantApi.getRestaurants(44.9, -93.2);

    expect(mockGet).toHaveBeenCalledWith('/places/search', {
      params: expect.objectContaining({ ll: '44.9,-93.2' }),
    });
  });
});
