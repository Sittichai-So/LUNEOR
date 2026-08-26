<script setup lang="ts">
const stats = [
  { value: 5, suffix: '', label: 'Signature Scents' },
  { value: 3, suffix: '', label: 'Fragrance Layers' },
  { value: 9, suffix: '+', label: 'Botanical Notes' },
  { value: 100, suffix: '%', label: 'Hand-Finished' }
]

const displayed = ref(stats.map(() => 0))
const sectionRef = ref<HTMLElement | null>(null)
let hasAnimated = false

function animate() {
  if (hasAnimated) return
  hasAnimated = true

  stats.forEach((stat, i) => {
    const duration = 1300
    const start = performance.now()

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      displayed.value[i] = Math.round(stat.value * eased)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  })
}

onMounted(() => {
  if (!sectionRef.value) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    displayed.value = stats.map((s) => s.value)
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        animate()
        observer.disconnect()
      }
    },
    { threshold: 0.4 }
  )
  observer.observe(sectionRef.value)
})
</script>

<template>
  <section ref="sectionRef" class="stats">
    <div class="container stats__grid">
      <div v-for="(stat, i) in stats" :key="stat.label" class="stats__item" v-reveal :style="{ transitionDelay: `${i * 80}ms` }">
        <span class="stats__number">{{ displayed[i] }}{{ stat.suffix }}</span>
        <span class="stats__label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  background: var(--cream-deep);
  border-top: 1px solid rgba(42, 34, 28, 0.08);
  border-bottom: 1px solid rgba(42, 34, 28, 0.08);
  padding-block: clamp(56px, 8vw, 88px);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  text-align: center;
}

.stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding-inline: 12px;
  border-left: 1px solid rgba(42, 34, 28, 0.1);
}

.stats__item:first-child {
  border-left: none;
}

.stats__number {
  font-family: var(--font-display);
  font-size: clamp(36px, 5vw, 54px);
  color: var(--gold-dark);
  font-variant-numeric: tabular-nums;
}

.stats__label {
  font-size: 11.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  max-width: 16ch;
}

@media (max-width: 720px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 36px;
  }

  .stats__item:nth-child(3) {
    border-left: none;
  }
}
</style>
