import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useFinanceStore } from '@/store/finance'
import { useState } from 'react'
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native'

const colorOptions = ['#34a853', '#ea4335', '#4285f4', '#fbbc04', '#8e24aa', '#00acc1']

export default function CategoriesScreen() {
  const categories = useFinanceStore(s => s.categories)
  const addCategory = useFinanceStore(s => s.addCategory)
  const deleteCategory = useFinanceStore(s => s.deleteCategory)
  const [name, setName] = useState('')
  const [color, setColor] = useState(colorOptions[0])

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Categories</ThemedText>
      <ThemedView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <View style={styles.row}>
          {colorOptions.map(c => (
            <Pressable key={c} onPress={() => setColor(c)} style={[styles.color, { backgroundColor: c, borderColor: color === c ? '#000' : '#fff' }]} />
          ))}
        </View>
        <Pressable
          onPress={() => {
            if (!name) return
            addCategory({ name, color })
            setName('')
            setColor(colorOptions[0])
          }}
          style={styles.button}
        >
          <ThemedText style={styles.buttonText}>Add</ThemedText>
        </Pressable>
      </ThemedView>
      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item }) => (
          <ThemedView style={styles.item}>
            <View style={[styles.color, { backgroundColor: item.color }]} />
            <ThemedText>{item.name}</ThemedText>
            <Pressable onPress={() => deleteCategory(item.id)} style={styles.delete}>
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
  row: { flexDirection: 'row', gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  color: { width: 28, height: 28, borderRadius: 14, borderWidth: 2 },
  button: { backgroundColor: '#0a7ea4', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, justifyContent: 'space-between', padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  delete: { backgroundColor: '#ea4335', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  deleteText: { color: '#fff' },
})
