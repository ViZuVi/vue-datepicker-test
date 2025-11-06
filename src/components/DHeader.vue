<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  currentYear: number
  currentMonth: number
}>()

const emit = defineEmits<{
  (e: 'prev'): void
  (e: 'next'): void
}>()

const { tm } = useI18n()
const monthName = computed(() => tm('months')[props.currentMonth])

</script>

<template>
  <div class="flex justify-between items-center py-4 px-2">
    <button class="cursor-pointer" @click="emit('prev')"><img src="../img/chevron_left.svg"></button>
    <h2>{{ monthName }} {{ currentYear }}</h2>
    <button class="cursor-pointer" @click="emit('next')"><img src="../img/chevron_right.svg"></button>
  </div>
</template>

<style scoped></style>
