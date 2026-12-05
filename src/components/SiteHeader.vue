<script setup>
import { brand, labels, nav } from '@/constants/site'
</script>

<template>
  <header class="header">
    <a class="header__logo" href="#">{{ brand }}</a>
    <nav class="header__nav">
      <a v-for="item in nav" :key="item.href" class="header__link" :href="item.href">{{ item.label }}</a>
    </nav>
    <button class="header__menu">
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
    font-size: 22px;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  &__nav {
    display: flex;
    gap: 40px;
    font-size: 17px;
  }

  &__link {
    border-bottom: 1px solid transparent;
    transition: border-color 0.3s;

    &:last-child,
    &:hover {
      border-color: currentColor;
    }
  }

  &__menu {
    display: none;
    align-items: center;
    gap: 10px;
    font-size: 15px;
  }

  &__burger {
    display: block;
    width: 22px;
    height: 8px;
    border-top: 1.5px solid;
    border-bottom: 1.5px solid;
  }

  @include mobile {
    top: 22px;
    left: 22px;
    right: 22px;
    align-items: center;

    &__logo {
      font-size: 15px;
    }

    &__nav {
      display: none;
    }

    &__menu {
      display: flex;
    }
  }
}
</style>
