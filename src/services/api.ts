import cardsData from '../data/cards.json'
import transactionData from '../data/transactions.json'
import type { Card, TransactionMap } from '@/types'

export async function fetchCards(): Promise<Card[]> {
  return cardsData
}

export async function fetchTransactioMap(): Promise<TransactionMap> {
  return transactionData
}
