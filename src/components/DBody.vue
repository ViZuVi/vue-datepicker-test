<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  today: Date
  selectedDate: Date
  currentYear: number
  currentMonth: number
}>()

const emit = defineEmits<{
  (e: 'select', day: number): void
}>()
 
const isToday = (day: number) => day === props.today.getDate() && props.currentMonth === props.today.getMonth() && props.currentYear === props.today.getFullYear()
const isSelected = (day: number) => props.selectedDate && day === props.selectedDate.getDate() && props.currentMonth === props.selectedDate.getMonth() && props.currentYear === props.selectedDate.getFullYear()

const daysInMonth = computed(() => {
  return new Date(props.currentYear, props.currentMonth + 1, 0).getDate()
})
const firstDayOfMonth = computed(() => {
  return new Date(props.currentYear, props.currentMonth, 1).getDay() || 7
})
const days = computed(() => {
  return [...Array(firstDayOfMonth.value - 1).fill(''), ...Array.from({ length: daysInMonth.value }, (_, i) => 1 + i)]
})
</script>

<template>
  <div class="grid grid-cols-7">
    <div
      v-for="(day, index) in days"
      :key="index"
      :class="{ 
        'outline outline-blue-400': isToday(day), 
        'hover:bg-blue-100 cursor-pointer': day, 
        'bg-blue-400 not-hover:text-white': isSelected(day),
      }"
      class="flex justify-center items-center p-2"
      @click="emit('select', day)"
    >
      {{ day }}
    </div>
  </div>
</template>

<style scoped></style>
