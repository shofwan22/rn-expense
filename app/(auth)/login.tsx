import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useFinanceStore } from '@/store/finance'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, StyleSheet, TextInput } from 'react-native'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
})

type Values = z.infer<typeof schema>

export default function LoginScreen() {
  const router = useRouter()
  const login = useFinanceStore(s => s.login)
  const { control, handleSubmit, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (values: Values) => {
    login(values.email, values.password)
    router.replace('/(tabs)/dashboard')
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Sign in</ThemedText>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            onBlur={onBlur}
            onChangeText={text => {
              onChange(text)
            }}
            value={value}
          />
        )}
      />
      {formState.errors.email && (
        <ThemedText style={styles.error}>{formState.errors.email.message}</ThemedText>
      )}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            onBlur={onBlur}
            onChangeText={text => {
              onChange(text)
            }}
            value={value}
          />
        )}
      />
      {formState.errors.password && (
        <ThemedText style={styles.error}>{formState.errors.password.message}</ThemedText>
      )}
      <Pressable onPress={handleSubmit(onSubmit)} style={styles.button}>
        <ThemedText style={styles.buttonText}>Continue</ThemedText>
      </Pressable>
      <Pressable
        onPress={() => {
          login('demo@example.com', 'demo')
          router.replace('/(tabs)/dashboard')
        }}
        style={[styles.button, { backgroundColor: '#687076' }]}
      >
        <ThemedText style={styles.buttonText}>Continue as demo</ThemedText>
      </Pressable>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 20,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0a7ea4',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    color: '#ea4335',
  },
})
