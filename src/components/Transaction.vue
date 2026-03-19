<script setup lang="ts">
import type { Transaction } from '@/types'

const props = defineProps<{
  transaction: Transaction
  isSelected: boolean
}>()
</script>

<template>
  <div
    class="transaction-container"
    :class="{
      'selected-transaction': isSelected && transaction.amount >= 0,
      refund: transaction.amount < 0,
    }"
  >
    <div class="transaction-description">
      {{ transaction.description }}
    </div>
    <div class="transaction-amount">{{ transaction.amount }}€</div>
  </div>
</template>

<style scoped>
.transaction-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #eaeaea;
  padding: 16px 20px;
  border-radius: 12px;
}

.transaction-description {
  font-size: 15px;
}

.transaction-amount {
  font-size: 15px;
  font-weight: 600;
}

.refund {
  border: 2px solid #a7f8a7;
}

.selected-transaction {
  border: 2px solid #fcdede;
}
</style>
