<script setup>
import { computed, ref } from 'vue'
import gsap from 'gsap'
import { useEntrance } from '@/composables/useEntrance'
import { useTitleWidth } from '@/composables/useTitleWidth'
import { pad } from '@/utils/format'

const props = defineProps({
  dish: { type: Object, required: true },
  index: { type: Number, required: true },
  count: { type: Number, required: true },
  mobile: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
  part: { type: String, default: 'front' },
  announce: { type: Boolean, default: true },
})

const root = ref(null)
const { onEnter } = useEntrance()
const chars = computed(() => [...props.dish.name])

onEnter((timeline) => {
  if (props.part === 'back') {
    timeline.from(root.value.querySelectorAll('.info__char'), { yPercent: 110, duration: 0.8, ease: 'power3.out', stagger: 0.045 }, 0.95)
  } else {
    timeline.from(root.value.querySelectorAll('.info__fade'), { y: 22, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07 }, 1.1)
  }
})
const titleWidth = useTitleWidth(() => props.dish.name)

const titleSize = computed(() => {
  const [max, room] = props.mobile ? [90, 350] : [200, 900]
  const width = titleWidth.value * 0.98 || chars.value.length * 0.96
  return `${Math.min(max, room / width).toFixed(1)}px`
})

function enter(el, done) {
  if (props.reduced) {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, onComplete: done })
    return
  }
  const timeline = gsap.timeline({ delay: 0.3, onComplete: done })
  timeline.from(el.querySelectorAll('.info__char'), { yPercent: 110, duration: 0.8, ease: 'power3.out', stagger: 0.045 })
  timeline.from(el.querySelectorAll('.info__fade'), { y: 22, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07 }, 0.15)
}

function leave(el, done) {
  if (props.reduced) {
    gsap.to(el, { opacity: 0, duration: 0.25, onComplete: done })
    return
  }
  const timeline = gsap.timeline({ onComplete: done })
  timeline.to(el.querySelectorAll('.info__char'), { yPercent: -110, duration: 0.45, ease: 'power2.in', stagger: 0.025 })
  timeline.to(el.querySelectorAll('.info__fade'), { y: -14, opacity: 0, duration: 0.35, ease: 'power2.in', stagger: 0.03 }, 0)
}
</script>

<template>
  <section ref="root" class="info" :class="`info--${part}`" :aria-live="announce ? 'polite' : 'off'">
    <Transition :css="false" @enter="enter" @leave="leave">
      <div :key="dish.id" class="info__body">
        <p class="info__count info__fade">{{ pad(index + 1) }} / {{ pad(count) }}<span class="info__place"> · {{ dish.place }}</span></p>
        <h1 class="info__title" :style="{ fontSize: titleSize }" :aria-label="dish.note ? `${dish.name} ${dish.note}` : dish.name">
          <span class="info__line" aria-hidden="true">
            <span v-for="(char, i) in chars" :key="i" class="info__char">{{ char }}</span>
          </span>
          <span v-if="dish.note" class="info__note info__fade" aria-hidden="true">{{ dish.note }}</span>
        </h1>
        <div class="info__about">
          <p class="info__text info__fade">{{ dish.description }}</p>
          <p class="info__list info__fade">{{ dish.ingredients.join(' · ') }}</p>
        </div>
        <p class="info__side info__fade">{{ dish.place }}</p>
      </div>
    </Transition>
  </section>
</template>

<style scoped lang="scss">
.info {
  position: absolute;
  left: 96px;
  top: 150px;
  width: 980px;
  height: 520px;
  pointer-events: none;

  &--back &__fade,
  &--back &__note,
  &--front &__title {
    visibility: hidden;
  }

  &--front &__note {
    visibility: visible;
  }

  &__body {
    position: absolute;
    inset: 0;
  }

  &__count {
    font-family: $font-display;
    font-size: readable(14);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    opacity: muted(0.75);
  }

  &__title {
    margin: 18px 0 22px;
    font-family: $font-display;
    font-weight: 900;
    line-height: 0.9;
    letter-spacing: -0.02em;
  }

  &__line {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    padding-bottom: 0.08em;
  }

  &__char {
    display: inline-block;
  }

  &__note {
    display: block;
    margin-top: 12px;
    font-family: $font-text;
    font-size: readable(40);
    font-style: italic;
    font-weight: 400;
    line-height: 1;
    letter-spacing: 0;
  }

  &__text {
    max-width: 420px;
    font-size: readable(21);
    line-height: 1.4;
  }

  &__list {
    margin-top: 24px;
    font-size: readable(15);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: muted(0.75);
  }

  &__place {
    display: none;
  }

  &__side {
    position: absolute;
    left: 1308px;
    top: 440px;
    display: flex;
    align-items: center;
    gap: 14px;
    font-family: $font-display;
    font-size: readable(12);
    letter-spacing: 0.3em;
    text-transform: uppercase;
    white-space: nowrap;
    writing-mode: vertical-rl;
    opacity: muted(0.7);
    translate: 0 calc(max(0, 1 - var(--scale, 1)) * -100%);

    &::before {
      content: '';
      width: 1px;
      height: 40px;
      background: currentColor;
    }
  }

  @include mobile {
    inset: 0;
    width: auto;
    height: auto;

    &__count {
      position: absolute;
      left: 22px;
      bottom: 745px;
      font-size: readable(12);
      line-height: 1.25;
      white-space: nowrap;
    }

    &__place {
      display: inline;
    }

    &__side {
      display: none;
    }

    &__title {
      position: absolute;
      left: 20px;
      top: 102px;
      margin: 0;
    }

    &__note {
      margin-top: 4px;
      font-size: readable(24);
    }

    &__about {
      position: absolute;
      left: 22px;
      right: 22px;
      top: 618px;
      height: 97px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }

    &__text {
      flex-shrink: 0;
      min-height: 82px;
      font-size: readable(16);
    }

    &__list {
      margin: 0;
      font-size: readable(12);
      flex-shrink: 0;
      line-height: 1.25;
    }
  }
}
</style>
