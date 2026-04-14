import { useState, useEffect } from 'react';
import { storage } from '@shared/storage/storage';

export function useStoredValue<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);

  useEffect(() => {
    storage.get<T>(key).then(stored => {
      if (stored !== null) setValue(stored);
    });
  }, [key]);

  const update = async (newValue: T) => {
    setValue(newValue);
    await storage.set(key, newValue);
  };

  return [value, update] as const;
}
