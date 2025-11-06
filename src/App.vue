<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import DatePicker from "./components/DatePicker.vue";

const { locale, t } = useI18n()
const selectedDate = ref('2025-11-06')
</script>

<template>
  <div class="flex justify-center mx-auto my-6">
    <label>{{ t('label') }}</label>
    <select v-model="locale">
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
  </div>
  <p class="mx-auto flex justify-center">{{ t('date') }} {{ selectedDate }}</p>
  <DatePicker v-model="selectedDate" />
</template>
