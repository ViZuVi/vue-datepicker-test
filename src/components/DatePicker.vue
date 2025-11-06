<script setup lang="ts">
import { ref } from 'vue'
import DHeader from "./DHeader.vue";
import DWeek from "./DWeek.vue";
import DBody from "./DBody.vue";

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', day: string): void
}>()

const initialDate = props.modelValue ? new Date(props.modelValue) : today

const today = new Date()
const currentMonth = ref(today.getMonth())
const currentYear = ref(today.getFullYear())
const selectedDate = ref(initialDate)

const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () =>  {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const selectDate = (day) => {
  if (!day) return
  const newDate = new Date(currentYear.value, currentMonth.value, day)
  selectedDate.value = newDate
  emit('update:modelValue', newDate.toISOString().split('T')[0])
}


</script>

<template>
  <div class="w-[300px] mx-auto mt-10 border border-neutral-200">
    <DHeader :currentMonth="currentMonth" :currentYear="currentYear" @prev="prevMonth" @next="nextMonth" />
    <DWeek />
    <DBody 
      :today="today"
      :currentMonth="currentMonth"
      :currentYear="currentYear"
      :selectedDate="selectedDate"
      @select="selectDate" 
    />
  </div>
</template>

<style scoped></style>
