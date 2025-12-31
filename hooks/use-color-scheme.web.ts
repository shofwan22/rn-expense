import { useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { useFinanceStore } from '@/store/finance';

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();
  const pref = useFinanceStore(s => s.themePreference);

  if (hasHydrated) {
    return pref === 'system' ? colorScheme : pref;
  }

  return 'light';
}
