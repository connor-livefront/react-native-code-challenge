import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

interface LocationResult {
  latitude: number;
  longitude: number;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Location.requestForegroundPermissionsAsync()
      .then(({ status }) => {
        if (status !== 'granted') {
          setError('Location permission denied');
          return;
        }
        return Location.getCurrentPositionAsync({});
      })
      .then(pos => {
        if (!pos) return;
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      })
      .catch(() => setError('Failed to get location'))
      .finally(() => setIsLoading(false));
  }, []);

  return { location, isLoading, error };
}
