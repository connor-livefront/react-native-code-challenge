import axios from 'axios';

export const foursquareApi = axios.create({
  baseURL: 'https://places-api.foursquare.com',
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_FOURSQUARE_API_KEY}`,
    "X-Places-Api-Version": '2025-06-17'
  }
});
