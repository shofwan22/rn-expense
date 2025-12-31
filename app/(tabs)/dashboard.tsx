import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { getMonthlySummary, useFinanceStore } from '@/store/finance'
import { arc as d3Arc, pie as d3Pie, type PieArcDatum } from 'd3-shape'
import { StyleSheet } from 'react-native'
import Svg, { G, Path } from 'react-native-svg'

export default function DashboardScreen() {
  const transactions = useFinanceStore(s => s.transactions)
  const categories = useFinanceStore(s => s.categories)
  const now = new Date()
  const summary = getMonthlySummary(now.getFullYear(), now.getMonth(), transactions)
  const data = categories
    .map(c => ({
      label: c.name,
      value: summary.items
        .filter(t => t.type === 'expense' && t.categoryId === c.id)
        .reduce((s, t) => s + t.amount, 0),
      color: c.color,
    }))
    .filter(d => d.value > 0)

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Summary</ThemedText>
      <ThemedView style={styles.row}>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Income</ThemedText>
          <ThemedText>${summary.income.toFixed(2)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Expense</ThemedText>
          <ThemedText>${summary.expense.toFixed(2)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Balance</ThemedText>
          <ThemedText>${summary.balance.toFixed(2)}</ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.chartContainer}>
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
})
