<script setup>
import { brand } from '@/constants/site'
import { finale } from '@/constants/story'
import { useMenu } from '@/composables/useMenu'

const { reduced } = useMenu()
const year = new Date().getFullYear()

function backToTable() {
  window.scrollTo({ top: 0, behavior: reduced.value ? 'auto' : 'smooth' })
}
</script>

<template>
  <section class="finale">
    <h2 class="finale__title">
      <span v-for="line in finale.title" :key="line">{{ line }}</span>
    </h2>
    <button class="finale__back" @click="backToTable">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M6 10l6-6 6 6" /></svg>
      {{ finale.back }}
    </button>
    <footer class="finale__foot">
      <span class="finale__brand">{{ brand }}</span>
      <span>{{ finale.note }}</span>
      <a class="finale__credit" :href="finale.credit.href" target="_blank" rel="noopener">{{ finale.credit.text }}</a>
      <span>© {{ year }}</span>
    </footer>
  </section>
</template>

<style scoped lang="scss">
.finale {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: u(150) u(96) u(48);
  background:
    radial-gradient(60% 70% at 70% 30%, var(--dish) 0%, transparent 100%),
    var(--ground);

  &__title {
    display: flex;
    flex-direction: column;
    font-family: $font-display;
    font-weight: 900;
    font-size: clamp(u(48), 9vw, u(150));
    line-height: 0.95;
  }

  &__back {
    display: inline-flex;
    align-items: center;
    gap: u(14);
    margin-top: u(56);
    padding: u(18) u(26);
    font-size: u(18);
    border: 1.5px solid color-mix(in srgb, var(--text) 55%, transparent);
    transition: background-color 0.3s, border-color 0.3s;

    svg {
      width: u(20);
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
    }

    &:hover {
      border-color: var(--text);
      background: color-mix(in srgb, var(--text) 12%, transparent);
    }
  }

  &__foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: u(12) u(32);
    width: 100%;
    margin-top: u(130);
    padding-top: u(24);
    font-size: u(15);
    border-top: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
    opacity: muted(0.8);
  }

  &__credit {
    text-decoration: underline;
    text-underline-offset: u(3);
    text-decoration-color: color-mix(in srgb, var(--text) 40%, transparent);
  }

  &__brand {
    font-family: $font-display;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  @include mobile {
    padding: u(96) u(22) u(32);

    &__title {
      font-size: 13vw;
    }

    &__foot {
      flex-direction: column;
      margin-top: u(90);
    }
  }
}
</style>
