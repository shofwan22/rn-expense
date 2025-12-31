import { ThemedView } from '@/components/themed-view'
import { ThemedText } from '@/components/themed-text'
import { useFinanceStore } from '@/store/finance'
import { FlatList, StyleSheet, TextInput, Pressable, View } from 'react-native'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  type: z.union([z.literal('income'), z.literal('expense')]),
  amount: z.number().positive(),
  categoryId: z.string().min(1),
  note: z.string().optional(),
})

type Values = z.infer<typeof schema>

export default function TransactionsScreen() {
  const txs = useFinanceStore(s => s.transactions)
  const categories = useFinanceStore(s => s.categories)
  const addTransaction = useFinanceStore(s => s.addTransaction)
  const deleteTransaction = useFinanceStore(s => s.deleteTransaction)
  const { register, setValue, handleSubmit, reset, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'expense', amount: 0, categoryId: categories[0]?.id ?? '', note: '' },
  })

  const onSubmit = (values: Values) => {
    const amount = values.amount
    addTransaction({ type: values.type, amount, categoryId: values.categoryId, date: Date.now(), note: values.note })
    reset()
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Transactions</ThemedText>
      <ThemedView style={styles.form}>
        <ThemedText type="subtitle">New</ThemedText>
        <View style={styles.row}>
          <Pressable
            onPress={() => setValue('type', 'income', { shouldValidate: true })}
            style={[styles.segment, styles.leftSegment]}
          >
            <ThemedText>Income</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => setValue('type', 'expense', { shouldValidate: true })}
            style={[styles.segment, styles.rightSegment]}
          >
            <ThemedText>Expense</ThemedText>
          </Pressable>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="decimal-pad"
          onChangeText={t => setValue('amount', Number(t || 0), { shouldValidate: true })}
          {...register('amount', { valueAsNumber: true })}
        />
        {formState.errors.amount && (
          <ThemedText style={styles.error}>{formState.errors.amount.message as string}</ThemedText>
        )}
        <View style={styles.rowWrap}>
          {categories.map(c => (
            <Pressable
              key={c.id}
              onPress={() => setValue('categoryId', c.id, { shouldValidate: true })}
              style={[styles.category, { borderColor: c.color }]}
            >
              <ThemedText>{c.name}</ThemedText>
            </Pressable>
          ))}
        </View>
        {formState.errors.categoryId && (
          <ThemedText style={styles.error}>{formState.errors.categoryId.message as string}</ThemedText>
        )}
        <TextInput
          style={styles.input}
          placeholder="Note"
          onChangeText={t => setValue('note', t)}
          {...register('note')}
        />
        <Pressable onPress={handleSubmit(onSubmit)} style={styles.button}>
          <ThemedText style={styles.buttonText}>Add</ThemedText>
        </Pressable>
      </ThemedView>

      <FlatList
        data={txs}
        keyExtractor={item => item.id}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item }) => (
          <ThemedView style={styles.item}>
            <ThemedText>{new Date(item.date).toLocaleDateString()}</ThemedText>
            <ThemedText>
              {item.type === 'income' ? '+' : '-'}${item.amount.toFixed(2)}
            </ThemedText>
            <ThemedText>
              {categories.find(c => c.id === item.categoryId)?.name ?? ''}
            </ThemedText>
            <Pressable onPress={() => deleteTransaction(item.id)} style={styles.delete}>
              <ThemedText style={styles.deleteText}>Delete</ThemedText>
            </Pressable>
          </ThemedView>
        )}
      />
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  form: { gap: 8 },
  row: { flexDirection: 'row' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  segment: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8, alignItems: 'center' },
  leftSegment: { borderTopLeftRadius: 8, borderBottomLeftRadius: 8 },
  rightSegment: { borderTopRightRadius: 8, borderBottomRightRadius: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  category: { borderWidth: 2, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 12 },
  button: { backgroundColor: '#0a7ea4', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  delete: { backgroundColor: '#ea4335', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  deleteText: { color: '#fff' },
  error: { color: '#ea4335' },
})

