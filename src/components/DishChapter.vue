<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { mobileQuery } from '@/composables/useLayout'
import { labels } from '@/constants/site'
import { gsap } from '@/utils/gsap'

const props = defineProps({
  dish: { type: Object, required: true },
  story: { type: Object, required: true },
  index: { type: Number, required: true },
  count: { type: Number, required: true },
  flip: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
})

const base = import.meta.env.BASE_URL
const root = ref(null)
const head = ref(null)
const title = ref(null)
const { width: room } = useElementSize(head)
const em = ref(0)
const titleSize = computed(() => (em.value && room.value ? `min(calc(190 * var(--u)), ${((room.value / em.value) * 0.98).toFixed(1)}px)` : null))
const pad = (n) => String(n).padStart(2, '0')
const dishSet = computed(() =>
  [600, 1100].map((width) => `${base}img/dishes/${props.dish.id}-${width}.webp ${width}w`).join(', '),
)
const piece = (name) => `${base}img/pieces/${name}.webp`
let context = null

async function measure() {
  const { fontWeight, fontFamily } = getComputedStyle(title.value)
  const font = `${fontWeight} 100px ${fontFamily}`
  await document.fonts.load(font, props.dish.name)
  const pen = document.createElement('canvas').getContext('2d')
  pen.font = font
  em.value = (pen.measureText(props.dish.name).width - props.dish.name.length) / 100
}

onMounted(() => {
  measure()
  if (props.reduced) return
  const amp = window.matchMedia(mobileQuery).matches ? 0.4 : 1
  context = gsap.context(() => {
    const reveal = { trigger: root.value, start: 'top 72%' }
    gsap.from('.chapter__title', { yPercent: 35, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: reveal })
    gsap.from('.chapter__count', { y: 16, opacity: 0, duration: 0.8, ease: 'power2.out', clearProps: 'opacity', scrollTrigger: reveal })
    gsap.from('.chapter__plate', {
      yPercent: 10,
      scale: 0.9,
      opacity: 0,
      duration: 1.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.value, start: 'top 60%' },
    })
    gsap.from('.chapter__body > *, .chapter__mark', {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
      stagger: 0.08,
      clearProps: 'opacity',
      scrollTrigger: { trigger: '.chapter__body', start: 'top 82%' },
    })
    const drift = { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true }
    gsap.fromTo('.chapter__piece', { y: (i) => (70 + i * 50) * amp }, { y: (i) => -(90 + i * 60) * amp, ease: 'none', scrollTrigger: drift })
    gsap.fromTo('.chapter__plate', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: drift })
  }, root.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section
    :id="`story-${dish.id}`"
    ref="root"
    class="chapter"
    :class="{ 'chapter--flip': flip }"
    :style="{ '--chars': dish.name.length }"
  >
    <header ref="head" class="chapter__head">
      <p class="chapter__count">{{ pad(index + 1) }} / {{ pad(count) }} · {{ dish.place }}</p>
      <h2 ref="title" class="chapter__title" :style="{ fontSize: titleSize }">{{ dish.name }}</h2>
      <p v-if="dish.note" class="chapter__note">{{ dish.note }}</p>
    </header>
    <div class="chapter__media">
      <div class="chapter__plate">
        <img
          class="chapter__dish"
          :src="`${base}img/dishes/${dish.id}-1100.webp`"
          :srcset="dishSet"
          sizes="(max-width: 767px) 100vw, 55vw"
          width="1100"
          :height="Math.round(1100 * dish.plate.ratio)"
          :alt="dish.name"
          loading="lazy" decoding="async"
          draggable="false"
        >
      </div>
      <span v-for="(name, i) in story.pieces" :key="name" class="chapter__piece" :class="`chapter__piece--${i}`">
        <img :src="piece(name)" alt="" loading="lazy" decoding="async" draggable="false">
      </span>
    </div>
    <div class="chapter__body">
      <p class="chapter__lead">{{ story.lead }}</p>
      <p v-for="text in story.text" :key="text" class="chapter__text">{{ text }}</p>
      <dl class="chapter__serve">
        <dt>{{ labels.serve }}</dt>
        <dd>{{ story.serve }}</dd>
      </dl>
    </div>
    <aside class="chapter__mark">
      <strong>{{ story.mark.value }}</strong>
      <span>{{ story.mark.caption }}</span>
    </aside>
  </section>
</template>

<style scoped lang="scss">
.chapter {
  --pad: #{u(96)};
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: u(32);
  padding: u(150) var(--pad) u(130);
  overflow-x: clip;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      45% 55% at 72% 62%,
      color-mix(in oklab, var(--dish) 80%, #ffe6c4) 0%,
      var(--dish) 45%,
      transparent 100%
    );
    pointer-events: none;
  }

  &--flip::before {
    background: radial-gradient(
      45% 55% at 30% 62%,
      color-mix(in oklab, var(--dish) 80%, #ffe6c4) 0%,
      var(--dish) 45%,
      transparent 100%
    );
  }

  > * {
    position: relative;
  }

  &__head {
    grid-column: 1 / -1;
    grid-row: 1;
  }

  &__count {
    font-family: $font-display;
    font-size: u(13);
    letter-spacing: 0.3em;
    text-transform: uppercase;
    opacity: muted(0.75);
  }

  &__title {
    margin-top: u(14);
    font-family: $font-display;
    font-weight: 900;
    font-size: min(u(190), calc((100vw - 2 * var(--pad)) / (var(--chars) * 0.9)));
    line-height: 0.9;
    letter-spacing: -0.01em;
  }

  &__note {
    margin-top: u(10);
    font-size: u(30);
    font-style: italic;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  &__media {
    grid-column: 6 / -1;
    grid-row: 1 / span 3;
    align-self: start;
    margin-top: clamp(u(140), 15vw, u(230));
    pointer-events: none;
  }

  &__plate {
    will-change: transform;
  }

  &__dish {
    width: 100%;
    height: auto;
    filter: drop-shadow(0 u(40) u(40) rgba(8, 2, 2, 0.45));
  }

  &__piece {
    position: absolute;
    will-change: transform;

    img {
      width: 100%;
      height: auto;
      filter: drop-shadow(0 u(18) u(18) rgba(8, 2, 2, 0.4));
    }

    &--0 {
      left: 0;
      top: 2%;
      width: 21%;
      rotate: -12deg;
    }

    &--1 {
      right: -5%;
      top: -12%;
      width: 18%;
      rotate: 16deg;
    }

    &--2 {
      right: 4%;
      bottom: -8%;
      width: 19%;
      rotate: -6deg;
    }
  }

  &__body {
    grid-column: 1 / 6;
    grid-row: 2;
    max-width: u(520);
    margin-top: u(48);
  }

  &__lead {
    font-size: u(28);
    line-height: 1.3;
  }

  &__text {
    margin-top: u(18);
    font-size: u(19);
    line-height: 1.6;
    opacity: muted(0.88);
  }

  &__serve {
    margin-top: u(34);
    padding-top: u(20);
    border-top: 1px solid color-mix(in srgb, var(--text) 30%, transparent);

    dt {
      font-family: $font-display;
      font-size: u(12);
      letter-spacing: 0.3em;
      text-transform: uppercase;
      opacity: muted(0.7);
    }

    dd {
      margin-top: u(10);
      font-size: u(19);
      line-height: 1.55;
    }
  }

  &__mark {
    grid-column: 1 / 6;
    grid-row: 3;
    align-self: end;
    display: flex;
    flex-direction: column;
    gap: u(10);
    max-width: u(420);
    margin-top: u(56);

    strong {
      font-family: $font-display;
      font-weight: 700;
      font-size: u(52);
      line-height: 1;
    }

    span {
      font-size: u(16);
      line-height: 1.45;
      opacity: muted(0.8);
    }
  }

  &--flip {
    .chapter__head {
      text-align: right;
    }

    .chapter__media {
      grid-column: 1 / 8;
    }

    .chapter__body,
    .chapter__mark {
      grid-column: 8 / -1;
    }

    .chapter__piece--0 {
      left: auto;
      right: 0;
    }

    .chapter__piece--1 {
      right: auto;
      left: -5%;
    }

    .chapter__piece--2 {
      right: auto;
      left: 4%;
    }
  }

  @include mobile {
    --pad: #{u(22)};
    display: flex;
    flex-direction: column;
    padding: u(96) var(--pad) u(80);

    &::before,
    &--flip::before {
      background: radial-gradient(
        90% 40% at 50% 34%,
        color-mix(in oklab, var(--dish) 80%, #ffe6c4) 0%,
        var(--dish) 45%,
        transparent 100%
      );
    }

    &--flip .chapter__head {
      text-align: left;
    }

    &__count {
      font-size: u(11);
    }

    &__note {
      font-size: u(20);
    }

    &__media {
      order: 2;
      align-self: stretch;
      margin: -6vw -4vw 0;
    }

    &__piece--0 {
      top: 10%;
    }

    &__piece--1 {
      top: 4%;
    }

    &__piece--2 {
      bottom: 2%;
    }

    &__body {
      order: 3;
      margin-top: u(28);
    }

    &__mark {
      order: 4;
      align-self: stretch;
      margin-top: u(36);

      strong {
        font-size: u(40);
      }
    }

    &__lead {
      font-size: u(22);
    }

    &__text,
    &__serve dd {
      font-size: u(17);
    }
  }
}
</style>
