import { language } from '@/utils/language'

const texts = {
  uk: {
    brand: 'Застілля',
    heading: 'Застілля — українська кухня',
    nav: [
      { label: 'Страви', href: '#dishes' },
      { label: 'Мапа', href: '#map' },
      { label: 'Застілля', href: '#feast' },
    ],
    labels: {
      prev: 'Попередня страва',
      next: 'Наступна страва',
      pause: 'Зупинити перемикання страв',
      play: 'Перемикати страви автоматично',
      menu: 'Меню',
      hint: 'крутіть стіл',
      dishes: 'Страви на столі',
      loading: 'Накриваємо на стіл',
      skip: 'Перейти до розповіді про страви',
      serve: 'Як подають',
    },
  },
  en: {
    brand: 'Zastillia',
    heading: 'Zastillia — Ukrainian cuisine',
    nav: [
      { label: 'Dishes', href: '#dishes' },
      { label: 'Map', href: '#map' },
      { label: 'The Feast', href: '#feast' },
    ],
    labels: {
      prev: 'Previous dish',
      next: 'Next dish',
      pause: 'Stop cycling through the dishes',
      play: 'Cycle through the dishes automatically',
      menu: 'Menu',
      hint: 'spin the table',
      dishes: 'Dishes on the table',
      loading: 'Setting the table',
      skip: 'Skip to the stories of the dishes',
      serve: 'How it’s served',
    },
  },
}

export const { brand, heading, nav, labels } = texts[language]
