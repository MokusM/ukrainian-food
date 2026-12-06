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
  column-gap: u(32);
  padding: u(150) u(96) u(40);

  &__title {
    grid-column: 1 / 7;
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(u(40), 5.2vw, u(84));
    line-height: 1.02;
  }

  &__side {
    grid-column: 8 / -1;
    padding-top: u(10);
  }

  &__text {
    font-size: u(22);
    line-height: 1.5;
    opacity: muted(0.9);
  }

  &__list {
    margin-top: u(40);
    list-style: none;
    border-top: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
  }

  &__link {
    display: grid;
    grid-template-columns: u(48) 1fr auto;
    align-items: baseline;
    padding: u(14) 0;
    border-bottom: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
    transition: padding 0.3s, background-color 0.3s;

    &:hover {
      padding-left: u(12);
      background: color-mix(in srgb, var(--text) 8%, transparent);
    }
  }

  &__index {
    font-family: $font-display;
    font-size: u(12);
    letter-spacing: 0.2em;
    opacity: muted(0.6);
  }

  &__name {
    font-family: $font-display;
    font-weight: 700;
    font-size: u(20);
  }

  &__place {
    font-size: u(16);
    opacity: muted(0.7);
  }

  @include mobile {
    display: block;
    padding: u(80) u(22) u(20);

    &__title {
      font-size: u(38);
    }

    &__side {
      margin-top: u(24);
    }

    &__text {
      font-size: u(18);
    }

    &__link {
      grid-template-columns: u(40) 1fr auto;
    }

    &__name {
      font-size: u(17);
    }

    &__place {
      font-size: u(14);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .intro__link {
    transition: background-color 0.3s;

    &:hover {
      padding-left: 0;
    }
  }
}
</style>
