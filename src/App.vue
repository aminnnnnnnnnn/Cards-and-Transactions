<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import CardComponent from './components/Card.vue'
import type { Card, TransactionMap } from './types'
import { fetchTransactioMap, fetchCards } from './services/api'
import TransactionComponent from './components/Transaction.vue'

const cards = ref<Card[]>([])
const transactionMap = ref<TransactionMap>({})

const selectedCardId = ref<string | null>(null)
const minimumAmount = ref<number | null>(null)

onMounted(async () => {
  cards.value = await fetchCards()
  transactionMap.value = await fetchTransactioMap()
})

function onCardSelected(cardId: string) {
  selectedCardId.value = cardId
}

const selectedTransactions = computed(() => {
  if (selectedCardId.value != null) {
    return transactionMap.value[selectedCardId.value]
  }
  return []
})

const filterTransactions = computed(() => {
  if (selectedTransactions.value) {
    if (minimumAmount.value === null) {
      return selectedTransactions.value
    }
    return selectedTransactions.value.filter(
      (t) => Math.abs(t.amount) >= (minimumAmount.value ?? 0),
    )
  }
  return []
})

watch(selectedCardId, () => {
  minimumAmount.value = null
})
</script>

<template>
  <div class="app-container">
    <div class="cards-container">
      <CardComponent
        @select="onCardSelected"
        v-for="card in cards"
        :key="card.id"
        :card="card"
        :is-selected="card.id === selectedCardId"
      />
    </div>

    <div v-if="selectedCardId">
      <div class="filter-section">
        <p class="filter-label">Amount Filter</p>
        <input
          class="filter-input"
          v-model.number="minimumAmount"
          type="number"
          placeholder="Filter by minimum amount"
        />
      </div>

      <div class="transactions-section">
        <p class="section-title">Transactions</p>

        <div v-if="filterTransactions.length > 0" class="transactions-list">
          <TransactionComponent
            v-for="transaction in filterTransactions"
            :key="transaction.id"
            :transaction="transaction"
            :is-selected="selectedCardId !== null"
          />
        </div>

        <p v-else class="no-transactions">No transactions found</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.cards-container {
  display: flex;
  gap: 16px;
}

.filter-section {
  margin-top: 30px;
  margin-bottom: 30px;
}

.filter-label {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 8px;
}

.filter-input {
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 12px 16px;
  width: 100%;
  font-size: 14px;
  box-sizing: border-box;
}

.transactions-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-title {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 8px;
}

.transactions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
