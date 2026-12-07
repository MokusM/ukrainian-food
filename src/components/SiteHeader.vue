<script setup>
import { ref } from 'vue'
import { onKeyStroke } from '@vueuse/core'
import { useEntrance } from '@/composables/useEntrance'
import { brand, labels, nav } from '@/constants/site'

const open = defineModel('open', { type: Boolean, default: false })
const root = ref(null)
const toggle = ref(null)
const { onEnter } = useEntrance()

onEnter((timeline) => {
  timeline.from(root.value.querySelectorAll('.header__logo, .header__link, .header__menu'), {
    y: -22,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.07,
  }, 1.1)
})

onKeyStroke('Escape', () => {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
})
</script>

<template>
  <header ref="root" class="header" :class="{ 'header--open': open }">
    <a class="header__logo" href="#">{{ brand }}</a>
    <nav id="site-nav" class="header__nav">
      <a
        v-for="item in nav"
        :key="item.href"
        class="header__link"
        :href="item.href"
        @click="open = false"
      >
        {{ item.label }}
      </a>
    </nav>
    <button ref="toggle" class="header__menu" aria-controls="site-nav" :aria-expanded="open" @click="open = !open">
      {{ labels.menu }}
      <i class="header__burger" />
    </button>
  </header>
</template>

<style scoped lang="scss">
.header {
  position: absolute;
  top: 40px;
  left: 96px;
  right: 96px;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  &__logo {
    font-family: $font-display;
    font-weight: 700;
    font-size: readable(22);
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  &__nav {
    display: flex;
    gap: 40px;
    font-size: readable(17);
  }

  &__link {
    border-bottom: 1px solid transparent;
    transition: border-color 0.3s;

    &:hover {
      border-color: currentColor;
    }
  }

  &__menu {
    display: none;
    align-items: center;
    gap: 10px;
    font-size: readable(15);
  }

  &__burger {
    display: block;
    width: 22px;
    height: 8px;
    border-top: 1.5px solid;
    border-bottom: 1.5px solid;
    transition: transform 0.3s;
  }

  @include mobile {
    top: 22px;
    left: 22px;
    right: 22px;
    align-items: center;

    &__logo {
      font-size: readable(15);
    }

    &__nav {
      position: absolute;
      top: 36px;
      right: 0;
      flex-direction: column;
      gap: 0;
      min-width: 190px;
      padding: 8px 18px;
      font-size: readable(18);
      background: var(--ground);
      border: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
      visibility: hidden;
      opacity: 0;
      transform: translateY(-8px);
      transition: opacity 0.25s, transform 0.25s, visibility 0.25s;
    }

    &__link {
      padding: 12px 0;

      & + & {
        border-top: 1px solid color-mix(in srgb, var(--text) 18%, transparent);
      }
    }

    &__menu {
      display: flex;
    }

    &--open &__nav {
      visibility: visible;
      opacity: 1;
      transform: none;
    }

    &--open &__burger {
      transform: scaleY(0.4);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .header__nav,
  .header__burger {
    transition: none;
  }

  .header__nav {
    transform: none;
  }
}
</style>
