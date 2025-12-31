import { useColorScheme as useRNColorScheme } from 'react-native'
import { useFinanceStore } from '@/store/finance'

export function useColorScheme() {
  const pref = useFinanceStore(s => s.themePreference)
  const system = useRNColorScheme() ?? 'light'
  if (pref === 'system') return system
  return pref
}
