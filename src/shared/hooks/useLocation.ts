import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { useStoredValue } from './useStoredValue';
import { StorageDefaults, StorageKeys  } from '@shared/storage/storageKeys';

interface LocationResult {
  latitude: number;
  longitude: number;
  locationName?: string,
}

export function useLocation() {
  const [location, setLocation] = useState<LocationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [storedLocation, update] = useStoredValue<LocationResult>(StorageKeys.LAST_LOCATION, StorageDefaults.LAST_LOCATION);
  
  useEffect(() => {
    // If we have a location already stored, just use that.
    if (storedLocation) {
      setLocation(storedLocation);
      setIsLoading(false);
      return;
    }

    // Otherwise, check for permissions, then refresh the current position.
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
        const { latitude, longitude } = pos.coords;

        Location.reverseGeocodeAsync({latitude, longitude})
          .then(results => results[0] ?? null)
          .then((address) => {
            const locationName = `${address.city}, ${address.region}`;
            update({
              latitude: latitude,
              longitude: longitude,
              locationName: locationName,
            })
            setLocation({
              latitude: latitude,
              longitude: longitude,
              locationName: locationName,
            });
          });
      })
      .catch(() => setError('Failed to get location'))
      .finally(() => setIsLoading(false));
  }, [storedLocation]);

  return { location, isLoading, error };
}
