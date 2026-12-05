<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import DishChapter from '@/components/DishChapter.vue'
import { useMenu } from '@/composables/useMenu'
import { chapters, intro } from '@/constants/story'
import { ScrollTrigger } from '@/utils/gsap'

const { dishes, active, reduced, select } = useMenu()
const root = ref(null)
const pad = (n) => String(n).padStart(2, '0')
let triggers = []

onMounted(() => {
  triggers = [...root.value.querySelectorAll('.chapter')].map((el, i) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => {
        if (self.isActive && active.value !== i) select(i)
      },
    }),
  )
})

onBeforeUnmount(() => triggers.forEach((trigger) => trigger.kill()))
</script>

<template>
  <div ref="root" class="story">
    <section id="dishes" class="intro">
      <h2 class="intro__title">{{ intro.title }}</h2>
      <div class="intro__side">
        <p class="intro__text">{{ intro.text }}</p>
        <ol class="intro__list">
          <li v-for="(dish, i) in dishes" :key="dish.id">
            <a class="intro__link" :href="`#story-${dish.id}`">
              <span class="intro__index">{{ pad(i + 1) }}</span>
              <span class="intro__name">{{ dish.name }}</span>
              <span class="intro__place">{{ dish.place }}</span>
            </a>
          </li>
        </ol>
      </div>
    </section>
    <DishChapter
      v-for="(dish, i) in dishes"
      :key="dish.id"
      :dish="dish"
      :story="chapters[dish.id]"
      :index="i"
      :count="dishes.length"
      :flip="i % 2 === 1"
      :reduced="reduced"
    />
  </div>
</template>

<style scoped lang="scss">
.story {
  background: var(--ground);
}

.intro {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: 32px;
  padding: 150px 96px 40px;

  &__title {
    grid-column: 1 / 7;
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(40px, 5.2vw, 84px);
    line-height: 1.02;
  }

  &__side {
    grid-column: 8 / -1;
    padding-top: 10px;
  }

  &__text {
    font-size: 22px;
    line-height: 1.5;
    opacity: 0.9;
  }

  &__list {
    margin-top: 40px;
    list-style: none;
    border-top: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
  }

  &__link {
    display: grid;
    grid-template-columns: 48px 1fr auto;
    align-items: baseline;
    padding: 14px 0;
    border-bottom: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
    transition: padding 0.3s, background-color 0.3s;

    &:hover {
      padding-left: 12px;
      background: color-mix(in srgb, var(--text) 8%, transparent);
    }
  }

  &__index {
    font-family: $font-display;
    font-size: 12px;
    letter-spacing: 0.2em;
    opacity: 0.6;
  }

  &__name {
    font-family: $font-display;
    font-weight: 700;
    font-size: 20px;
  }

  &__place {
    font-size: 16px;
    opacity: 0.7;
  }

  @include mobile {
    display: block;
    padding: 80px 22px 20px;

    &__title {
      font-size: 38px;
    }

    &__side {
      margin-top: 24px;
    }

    &__text {
      font-size: 18px;
    }

    &__link {
      grid-template-columns: 40px 1fr auto;
    }

    &__name {
      font-size: 17px;
    }

    &__place {
      font-size: 14px;
    }
  }
}
</style>
