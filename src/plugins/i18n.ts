import { createI18n } from 'vue-i18n'

const messages = {
  ru: {
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    months: [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ],
    language: 'Русский',
    label: 'Выберите язык: ',
    date: 'Выбранная дата: '
  },
  en: {
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    language: 'English',
    label: 'Select language: ',
    date: 'Selected date: '
  },
}

export const i18n = createI18n({
  locale: navigator.language.split('-')[0] || 'ru',
  fallbackLocale: 'ru',
  messages,
  legacy: false
})