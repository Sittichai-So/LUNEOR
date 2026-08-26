<script setup lang="ts">
const words = [
  'Premium Quality',
  'Long Lasting',
  'Hand-Finished in Glass',
  'Five Signature Scents',
  'Made for Every Journey'
]
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <span v-for="group in 2" :key="group" class="marquee__group">
        <span v-for="word in words" :key="word" class="marquee__item">
          {{ word }}
          <span class="marquee__mark">✦</span>
        </span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  background: var(--black);
  padding-block: 20px;
  overflow: hidden;
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 32s linear infinite;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

.marquee__group {
  display: flex;
  flex-shrink: 0;
}

.marquee__item {
  display: flex;
  align-items: center;
  gap: 28px;
  padding-inline: 28px;
  white-space: nowrap;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(15px, 2vw, 19px);
  color: var(--gold-light);
}

.marquee__mark {
  font-style: normal;
  font-size: 10px;
  color: var(--gold-dark);
}

@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
