import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Colors } from '@/constants/theme'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { getMonthlySummary, useFinanceStore } from '@/store/finance'
import { arc as d3Arc, pie as d3Pie, type PieArcDatum } from 'd3-shape'
import * as Haptics from 'expo-haptics'
import { useMemo, useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import Svg, { G, Path } from 'react-native-svg'

export default function DashboardScreen() {
  const transactions = useFinanceStore(s => s.transactions)
  const categories = useFinanceStore(s => s.categories)
  const now = new Date()
  const summary = getMonthlySummary(now.getFullYear(), now.getMonth(), transactions)
  const [mode, setMode] = useState<'expense' | 'income'>('expense')
  const scheme = useColorScheme()
  const tint = Colors[scheme ?? 'light'].tint
  const currency = useMemo(() => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }), [])

  const data = useMemo(() => {
    return categories
      .map(c => ({
        label: c.name,
        value: summary.items
          .filter(t => t.type === mode && t.categoryId === c.id)
          .reduce((s, t) => s + t.amount, 0),
        color: c.color,
      }))
      .filter(d => d.value > 0)
  }, [categories, summary.items, mode])

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Summary</ThemedText>
      <ThemedView style={styles.row}>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Income</ThemedText>
          <ThemedText>{currency.format(summary.income)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Expense</ThemedText>
          <ThemedText>{currency.format(summary.expense)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Balance</ThemedText>
          <ThemedText>{currency.format(summary.balance)}</ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.chartContainer}>
        <View style={styles.toggleRow}>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync()
              setMode('expense')
            }}
            accessibilityState={{ selected: mode === 'expense' }}
            style={[styles.toggle, mode === 'expense' && { backgroundColor: tint, borderColor: tint }]}
          >
            <ThemedText style={mode === 'expense' ? { color: '#fff' } : undefined}>Expenses</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync()
              setMode('income')
            }}
            accessibilityState={{ selected: mode === 'income' }}
            style={[styles.toggle, mode === 'income' && { backgroundColor: tint, borderColor: tint }]}
          >
            <ThemedText style={mode === 'income' ? { color: '#fff' } : undefined}>Income</ThemedText>
          </Pressable>
        </View>
        <Svg width={300} height={300} style={styles.chart}>
          <G x={150} y={150}>
            {d3Pie<{ label: string; value: number; color: string }>()
              .value(d => d.value)(data)
              .map((slice: PieArcDatum<{ label: string; value: number; color: string }>, i: number) => {
                const arcGen = d3Arc<any>().outerRadius(120).innerRadius(60)
                const pathD = arcGen(slice as any) ?? ''
                return <Path key={i} d={pathD} fill={data[i].color} />
              })}
          </G>
        </Svg>
        <ThemedText style={styles.centerLabel}>
          {mode === 'expense' ? 'Total Expense ' : 'Total Income '}
          {currency.format(data.reduce((s, d) => s + d.value, 0))}
        </ThemedText>
        <View style={styles.legend}>
          {data.map(d => (
            <View key={d.label} style={styles.legendRow}>
              <View style={[styles.legendSwatch, { backgroundColor: d.color }]} />
              <ThemedText>
                {d.label} {currency.format(d.value)}
              </ThemedText>
            </View>
          ))}
          {data.length === 0 && <ThemedText>No {mode} this month</ThemedText>}
        </View>
      </ThemedView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { flexDirection: 'row', gap: 8, marginVertical: 12 },
  card: { flex: 1, padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  chartContainer: { height: 300 },
  chart: { flex: 1 },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  toggle: { flex: 1, borderWidth: 1, borderColor: '#ccc', paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  centerLabel: { textAlign: 'center', marginTop: 8 },
  legend: { marginTop: 8, gap: 6 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendSwatch: { width: 16, height: 16, borderRadius: 8 },
})
