<script setup lang="ts">
import type { Card } from '@/types'

const props = defineProps<{
  card: Card
  isSelected: boolean
}>()

const emit = defineEmits<{
  select: [cardId: string]
}>()

function handleClick() {
  emit('select', props.card.id)
}
</script>

<template>
  <div
    class="card"
    :class="{ 'card-selected': isSelected }"
    @click="handleClick"
  >
    <p class="card-title">{{ card.description }}</p>
    <p class="card-id">{{ card.id }}</p>
  </div>
</template>

<style scoped>
.card {
  background-color: #eaeaea;
  padding: 20px;
  border-radius: 12px;
  cursor: pointer;
  flex: 1;
  transition: all 0.2s;
}

.card-selected {
  background-color: #cce5ff;
  transform: scale(1.02);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.card-id {
  font-size: 13px;
  color: #888;
  margin: 0;
}
</style>
