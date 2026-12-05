<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { feast } from '@/constants/story'
import { gsap } from '@/utils/gsap'

const { dishes, reduced } = useMenu()
const root = ref(null)
const base = import.meta.env.BASE_URL
const numerals = ['I', 'II', 'III', 'IV']
const byId = Object.fromEntries(dishes.map((dish) => [dish.id, dish]))
const eve = byId[feast.eve.dish]
const image = (id) => `${base}img/dishes/${id}-600.webp`
let context = null

onMounted(() => {
  if (reduced.value) return
  context = gsap.context(() => {
    gsap.from('.feast__step', {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: '.feast__steps', start: 'top 78%' },
    })
    gsap.from('.feast__eve-dish', {
      x: -80,
      rotate: -8,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.feast__eve', start: 'top 75%' },
    })
  }, root.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section id="feast" ref="root" class="feast">
    <div class="feast__inner">
      <header class="feast__head">
        <h2 class="feast__title">{{ feast.title }}</h2>
        <p class="feast__text">{{ feast.text }}</p>
      </header>
      <ol class="feast__steps">
        <li v-for="(step, i) in feast.steps" :key="step.name" class="feast__step">
          <span class="feast__numeral">{{ numerals[i] }}</span>
          <h3 class="feast__name">{{ step.name }}</h3>
          <div class="feast__plates" :class="{ 'feast__plates--pair': step.dishes.length > 1 }">
            <a
              v-for="id in step.dishes"
              :key="id"
              class="feast__plate"
              :href="`#story-${id}`"
              :aria-label="byId[id].name"
            >
              <img :src="image(id)" alt="" loading="lazy" draggable="false">
            </a>
          </div>
          <p class="feast__step-text">{{ step.text }}</p>
        </li>
      </ol>
    </div>
    <div class="feast__eve" :style="{ '--eve': eve.colors.dish, '--eve-deep': eve.colors.deep }">
      <a class="feast__eve-dish" :href="`#story-${eve.id}`" :aria-label="eve.name">
        <img :src="`${base}img/dishes/${eve.id}-1100.webp`" alt="" loading="lazy" draggable="false">
      </a>
      <div class="feast__eve-body">
        <h3 class="feast__eve-title">{{ feast.eve.title }}</h3>
        <p class="feast__eve-text">{{ feast.eve.text }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.feast {
  position: relative;
  color: #2a1606;
  background: $linen;

  &__inner {
    padding: 120px 96px 110px;
  }

  &__head {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 32px;
    align-items: end;
  }

  &__title {
    grid-column: 1 / 8;
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(40px, 5.2vw, 84px);
    line-height: 1.02;
  }

  &__text {
    grid-column: 8 / -1;
    font-size: 21px;
    line-height: 1.5;
  }

  &__steps {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
    margin-top: 80px;
    list-style: none;
  }

  &__step {
    display: flex;
    flex-direction: column;
    padding-top: 22px;
    border-top: 2px solid #2a1606;
  }

  &__numeral {
    font-family: $font-display;
    font-weight: 900;
    font-size: 56px;
    line-height: 1;
    color: #a3162f;
  }

  &__name {
    margin-top: 14px;
    font-family: $font-display;
    font-size: 15px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
  }

  &__plates {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 230px;
    margin: 20px 0 12px;

    &--pair .feast__plate {
      width: 66%;

      &:first-child {
        margin-right: -26%;
        transform: translateY(-14%);
      }

      &:last-child {
        transform: translateY(16%);
      }
    }
  }

  &__plate {
    width: 92%;
    transition: transform 0.4s $ease;

    img {
      width: 100%;
      height: auto;
      filter: drop-shadow(0 22px 22px rgba(42, 22, 6, 0.35));
    }

    &:hover {
      transform: translateY(-6px);
    }
  }

  &__step-text {
    font-size: 18px;
    line-height: 1.55;
  }

  &__eve {
    position: relative;
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 32px;
    align-items: center;
    padding: 90px 96px;
    color: #f6e7d2;
    background: radial-gradient(60% 120% at 25% 50%, var(--eve) 0%, var(--eve-deep) 100%);
    overflow: hidden;
  }

  &__eve-dish {
    grid-column: 1 / 6;

    img {
      width: 100%;
      height: auto;
      filter: drop-shadow(0 30px 36px rgba(0, 0, 0, 0.5));
    }
  }

  &__eve-body {
    grid-column: 7 / -1;
  }

  &__eve-title {
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(32px, 3.6vw, 56px);
    line-height: 1.05;
  }

  &__eve-text {
    margin-top: 20px;
    max-width: 520px;
    font-size: 22px;
    line-height: 1.5;
  }

  @include mobile {
    &__inner {
      padding: 72px 22px 64px;
    }

    &__head {
      display: block;
    }

    &__text {
      margin-top: 18px;
      font-size: 18px;
    }

    &__title {
      font-size: 36px;
    }

    &__steps {
      grid-template-columns: 1fr;
      gap: 44px;
      margin-top: 48px;
    }

    &__plates {
      height: 200px;
    }

    &__eve {
      display: block;
      padding: 56px 22px 64px;
    }

    &__eve-dish {
      display: block;
      width: 90%;
      margin: 0 auto 28px;
    }

    &__eve-text {
      font-size: 18px;
    }
  }
}
</style>
