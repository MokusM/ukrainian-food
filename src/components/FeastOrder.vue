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
              <img :src="image(id)" alt="" width="1100" :height="Math.round(1100 * byId[id].plate.ratio)" loading="lazy" decoding="async" draggable="false">
            </a>
          </div>
          <p class="feast__step-text">{{ step.text }}</p>
        </li>
      </ol>
    </div>
    <div class="feast__eve" :style="{ '--eve': eve.colors.dish, '--eve-deep': eve.colors.deep }">
      <a class="feast__eve-dish" :href="`#story-${eve.id}`" :aria-label="eve.name">
        <img :src="`${base}img/dishes/${eve.id}-1100.webp`" alt="" width="1100" :height="Math.round(1100 * eve.plate.ratio)" loading="lazy" decoding="async" draggable="false">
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
  @include fixed-palette;
  color: #2a1606;
  background: $linen;

  &__inner {
    padding: u(120) u(96) u(110);
  }

  &__head {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: u(32);
    align-items: end;
  }

  &__title {
    grid-column: 1 / 8;
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(u(40), 5.2vw, u(84));
    line-height: 1.02;
  }

  &__text {
    grid-column: 8 / -1;
    font-size: u(21);
    line-height: 1.5;
  }

  &__steps {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: u(32);
    margin-top: u(80);
    list-style: none;
  }

  &__step {
    display: flex;
    flex-direction: column;
    padding-top: u(22);
    border-top: 2px solid #2a1606;
  }

  &__numeral {
    font-family: $font-display;
    font-weight: 900;
    font-size: u(56);
    line-height: 1;
    color: #a3162f;
  }

  &__name {
    margin-top: u(14);
    font-family: $font-display;
    font-size: u(15);
    letter-spacing: 0.25em;
    text-transform: uppercase;
  }

  &__plates {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: u(230);
    margin: u(20) 0 u(12);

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
      filter: drop-shadow(0 u(22) u(22) rgba(42, 22, 6, 0.35));
    }

    &:hover {
      transform: translateY(u(-6));
    }
  }

  &__step-text {
    font-size: u(18);
    line-height: 1.55;
  }

  &__eve {
    position: relative;
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: u(32);
    align-items: center;
    padding: u(90) u(96);
    --text: #f6e7d2;
    color: var(--text);
    background: radial-gradient(60% 120% at 25% 50%, var(--eve) 0%, var(--eve-deep) 100%);
    overflow: hidden;
  }

  &__eve-dish {
    grid-column: 1 / 6;

    img {
      width: 100%;
      height: auto;
      filter: drop-shadow(0 u(30) u(36) rgba(0, 0, 0, 0.5));
    }
  }

  &__eve-body {
    grid-column: 7 / -1;
  }

  &__eve-title {
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(u(32), 3.6vw, u(56));
    line-height: 1.05;
  }

  &__eve-text {
    margin-top: u(20);
    max-width: u(520);
    font-size: u(22);
    line-height: 1.5;
  }

  @include mobile {
    &__inner {
      padding: u(72) u(22) u(64);
    }

    &__head {
      display: block;
    }

    &__text {
      margin-top: u(18);
      font-size: u(18);
    }

    &__title {
      font-size: u(36);
    }

    &__steps {
      grid-template-columns: 1fr;
      gap: u(44);
      margin-top: u(48);
    }

    &__plates {
      height: u(200);
    }

    &__eve {
      display: block;
      padding: u(56) u(22) u(64);
    }

    &__eve-dish {
      display: block;
      width: 90%;
      margin: 0 auto u(28);
    }

    &__eve-text {
      font-size: u(18);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .feast__plate {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}
</style>
