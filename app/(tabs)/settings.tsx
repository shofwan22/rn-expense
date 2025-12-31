import { ThemedView } from '@/components/themed-view'
import { ThemedText } from '@/components/themed-text'
import { useFinanceStore } from '@/store/finance'
import { StyleSheet, Pressable, View } from 'react-native'
import { useRouter } from 'expo-router'

export default function SettingsScreen() {
  const theme = useFinanceStore(s => s.themePreference)
  const setTheme = useFinanceStore(s => s.setThemePreference)
  const logout = useFinanceStore(s => s.logout)
  const router = useRouter()

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Settings</ThemedText>
      <ThemedText type="subtitle">Theme</ThemedText>
      <View style={styles.row}>
        {(['system', 'light', 'dark'] as const).map(key => (
          <Pressable
            key={key}
            onPress={() => setTheme(key)}
            style={[styles.option, { borderColor: theme === key ? '#0a7ea4' : '#ccc' }]}
          >
            <ThemedText>{key}</ThemedText>
          </Pressable>
        ))}
      </View>
      <Pressable
        onPress={() => {
          logout()
          router.replace('/(auth)/login')
        }}
        style={styles.signout}
      >
        <ThemedText style={styles.signoutText}>Sign out</ThemedText>
      </Pressable>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: { flexDirection: 'row', gap: 8 },
  option: { borderWidth: 2, borderRadius: 10, paddingVertical: 6, paddingHorizontal: 12 },
  signout: { marginTop: 24, backgroundColor: '#ea4335', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  signoutText: { color: '#fff', fontSize: 16, fontWeight: '600' },
})

