<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { tm } = useI18n()
const weekdays = computed(() => tm('weekdays'))

</script>

<template>
  <div class="grid grid-cols-7 px-2">
    <div class="flex justify-center items-center" v-for="day in weekdays" :key="day">{{ day }}</div>
  </div>
</template>

<style scoped></style>
