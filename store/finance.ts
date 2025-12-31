import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string
  type: TransactionType
  amount: number
  categoryId: string
  date: number
  note?: string
}

export type Category = {
  id: string
  name: string
  color: string
}

export type User = {
  id: string
  email: string
}

export type ThemePreference = 'system' | 'light' | 'dark'

type FinanceState = {
  user: User | null
  transactions: Transaction[]
  categories: Category[]
  themePreference: ThemePreference
  addTransaction: (t: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, t: Partial<Omit<Transaction, 'id'>>) => void
  deleteTransaction: (id: string) => void
  addCategory: (c: Omit<Category, 'id'>) => void
  updateCategory: (id: string, c: Partial<Omit<Category, 'id'>>) => void
  deleteCategory: (id: string) => void
  login: (email: string, password: string) => void
  logout: () => void
  setThemePreference: (pref: ThemePreference) => void
}

const defaultCategories: Category[] = [
  { id: 'groceries', name: 'Groceries', color: '#34a853' },
  { id: 'rent', name: 'Rent', color: '#ea4335' },
  { id: 'salary', name: 'Salary', color: '#4285f4' },
  { id: 'transport', name: 'Transport', color: '#fbbc04' },
]

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      user: null,
      transactions: [],
      categories: defaultCategories,
      themePreference: 'system',
      addTransaction: t => {
        const id = `${Date.now()}`
        set(state => ({ transactions: [{ id, ...t }, ...state.transactions] }))
      },
      updateTransaction: (id, t) => {
        set(state => ({
          transactions: state.transactions.map(item => (item.id === id ? { ...item, ...t } : item)),
        }))
      },
      deleteTransaction: id => {
        set(state => ({ transactions: state.transactions.filter(item => item.id !== id) }))
      },
      addCategory: c => {
        const id = `${Date.now()}`
        set(state => ({ categories: [...state.categories, { id, ...c }] }))
      },
      updateCategory: (id, c) => {
        set(state => ({
          categories: state.categories.map(item => (item.id === id ? { ...item, ...c } : item)),
        }))
      },
      deleteCategory: id => {
        set(state => ({ categories: state.categories.filter(item => item.id !== id) }))
      },
      login: (email, password) => {
        const user: User = { id: `${Date.now()}`, email }
        set({ user })
      },
      logout: () => set({ user: null }),
      setThemePreference: pref => set({ themePreference: pref }),
    }),
    {
      name: 'finance-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        transactions: state.transactions,
        categories: state.categories,
        themePreference: state.themePreference,
      }),
    }
  )
)

export function getMonthlySummary(year: number, monthIndex: number, txs: Transaction[]) {
  const start = new Date(year, monthIndex, 1).getTime()
  const nextMonth = new Date(year, monthIndex + 1, 1).getTime()
  const items = txs.filter(t => t.date >= start && t.date < nextMonth)
  const income = items.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expense = items.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  return { income, expense, balance: income - expense, items }
}

