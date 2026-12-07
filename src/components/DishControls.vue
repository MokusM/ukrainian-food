<script setup>
import { ref } from 'vue'
import { useEntrance } from '@/composables/useEntrance'
import { labels } from '@/constants/site'

defineProps({
  dishes: { type: Array, required: true },
  active: { type: Number, required: true },
  playing: { type: Boolean, required: true },
})

defineEmits(['prev', 'next', 'select', 'toggle'])

const root = ref(null)
const bar = ref(null)
const { onEnter } = useEntrance()

onEnter((timeline) => {
  timeline.from(root.value.children, { y: 26, opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.08 }, 1.25)
})

defineExpose({ bar })
</script>

<template>
  <nav ref="root" class="controls" :aria-label="labels.dishes">
    <div class="controls__arrows">
      <button class="controls__arrow" :aria-label="labels.prev" @click="$emit('prev')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
      </button>
      <button class="controls__arrow" :aria-label="labels.next" @click="$emit('next')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
      </button>
      <button
        class="controls__arrow controls__play"
        :aria-label="playing ? labels.pause : labels.play"
        @click="$emit('toggle')"
      >
        <svg v-if="playing" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z" /></svg>
        <span ref="bar" class="controls__progress" />
      </button>
      <span class="controls__hint">{{ labels.hint }}</span>
    </div>
    <ul class="controls__list">
      <li v-for="(dish, i) in dishes" :key="dish.id">
        <button
          class="controls__dish"
          :class="{ 'controls__dish--active': i === active }"
          :aria-current="i === active"
          @click="$emit('select', i)"
        >
          {{ dish.name }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
.controls {
  position: absolute;
  left: 96px;
  top: 690px;
  z-index: 5;

  &__arrows {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  &__arrow {
    display: grid;
    place-items: center;
    width: 60px;
    height: 60px;
    border: 1.5px solid color-mix(in srgb, var(--text) 55%, transparent);
    transition: background-color 0.3s, border-color 0.3s;

    svg {
      width: 22px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
    }

    &:hover {
      border-color: var(--text);
      background: color-mix(in srgb, var(--text) 12%, transparent);
    }
  }

  &__play {
    position: relative;
  }

  &__progress {
    position: absolute;
    left: -1.5px;
    right: -1.5px;
    bottom: -1.5px;
    height: 2px;
    background: var(--text);
    transform: scaleX(var(--progress, 0));
    transform-origin: 0 50%;
  }

  &__hint {
    display: none;
  }

  &__list {
    display: flex;
    gap: 22px;
    margin-top: 26px;
    list-style: none;
  }

  &__dish {
    padding: 4px 0;
    font-size: readable(16);
    opacity: muted(0.6);
    border-bottom: 1px solid transparent;
    transition: opacity 0.3s, border-color 0.3s;

    &:hover,
    &--active {
      opacity: 1;
    }

    &--active {
      border-color: currentColor;
    }
  }

  @include mobile {
    left: 22px;
    right: 22px;
    top: 740px;

    &__arrow {
      width: 48px;
      height: 48px;
    }

    &__hint {
      display: block;
      margin-left: auto;
      font-size: readable(14);
      opacity: muted(0.65);
    }

    &__list {
      display: none;
    }
  }
}
</style>
