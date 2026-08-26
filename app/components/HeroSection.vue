<script setup lang="ts">
const heroBg = ref<HTMLElement | null>(null)
let reduceMotion = false

function onScroll() {
  if (!heroBg.value || reduceMotion) return
  const shift = Math.min(window.scrollY * 0.18, 90)
  heroBg.value.style.transform = `translate3d(0, ${shift}px, 0) scale(1.15)`
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <section id="top" class="hero">
    <img ref="heroBg" src="~/assets/images/crop/hero-bg.jpg" alt="LUNEOR Car Perfume" fetchpriority="high" class="hero__bg" />
    <div class="hero__vignette" />

    <div class="hero__sparkles" aria-hidden="true">
      <span class="sparkle sparkle--1">✦</span>
      <span class="sparkle sparkle--2">✦</span>
      <span class="sparkle sparkle--3">✦</span>
      <span class="sparkle sparkle--4">✦</span>
    </div>

    <div class="hero__content container">
      <p class="hero__kicker">Luxury Car Fragrance</p>
      <p class="hero__lede">
        A handcrafted scent in a hand-blown glass bottle — hung quietly from the mirror,
        it turns every drive into something worth remembering.
      </p>
      <p class="hero__lede-th" lang="th">น้ำหอมรถยนต์แฮนด์เมด กลิ่นหอมที่ขับเคลื่อนความทรงจำในทุกการเดินทาง</p>

      <div class="hero__actions">
        <a href="#collection" class="btn btn-solid">Discover the Collection</a>
        <a href="#philosophy" class="btn btn-outline hero__ghost">Our Story</a>
      </div>
    </div>

    <a href="#collection" class="hero__scroll" aria-label="Scroll to collection">
      <span class="hero__scroll-line" />
      Scroll
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  background: var(--black);
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transform: scale(1.15);
  will-change: transform;
}

.hero__vignette {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to bottom,
    rgba(12, 10, 8, 0.12) 0%,
    rgba(12, 10, 8, 0.05) 28%,
    rgba(12, 10, 8, 0.4) 55%,
    rgba(12, 10, 8, 0.7) 78%,
    rgba(12, 10, 8, 0.94) 100%
  );
}

.hero__sparkles {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}

.sparkle {
  position: absolute;
  color: var(--gold-light);
  text-shadow: 0 0 14px rgba(217, 189, 139, 0.85);
  opacity: 0.15;
  animation: twinkle 4.5s ease-in-out infinite;
}

.sparkle--1 {
  top: 20%;
  left: 14%;
  font-size: 15px;
  animation-delay: 0s;
}

.sparkle--2 {
  top: 32%;
  right: 16%;
  font-size: 10px;
  animation-delay: 1.4s;
}

.sparkle--3 {
  top: 64%;
  left: 9%;
  font-size: 9px;
  animation-delay: 2.6s;
}

.sparkle--4 {
  top: 24%;
  right: 30%;
  font-size: 12px;
  animation-delay: 0.7s;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.12; transform: scale(0.8); }
  50% { opacity: 0.9; transform: scale(1.2); }
}

.hero__content {
  position: relative;
  z-index: 3;
  text-align: center;
  color: var(--cream);
  padding-bottom: clamp(64px, 9vw, 108px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero__kicker {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--gold-light);
  margin-bottom: 18px;
  animation: hero-in 1s var(--ease) both;
  animation-delay: 0.15s;
}

.hero__lede {
  max-width: 480px;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(18px, 2.4vw, 23px);
  line-height: 1.55;
  color: rgba(250, 243, 234, 0.92);
  animation: hero-in 1s var(--ease) both;
  animation-delay: 0.35s;
}

.hero__lede-th {
  max-width: 420px;
  margin-top: 10px;
  font-size: 13.5px;
  letter-spacing: 0.02em;
  color: rgba(250, 243, 234, 0.6);
  animation: hero-in 1s var(--ease) both;
  animation-delay: 0.48s;
}

.hero__actions {
  margin-top: 40px;
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  justify-content: center;
  animation: hero-in 1s var(--ease) both;
  animation-delay: 0.64s;
}

@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__kicker,
  .hero__lede,
  .hero__lede-th,
  .hero__actions {
    animation: none;
  }

  .sparkle {
    animation: none;
    opacity: 0.3;
  }
}

.hero__ghost {
  border-color: rgba(250, 243, 234, 0.55);
}

.hero__ghost:hover {
  background: var(--cream);
  border-color: var(--cream);
  color: var(--ink);
}

.hero__scroll {
  position: absolute;
  z-index: 3;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: rgba(250, 243, 234, 0.7);
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.hero__scroll-line {
  width: 1px;
  height: 34px;
  background: linear-gradient(to bottom, rgba(250, 243, 234, 0.05), var(--gold-light));
  animation: scroll-pulse 2.2s ease-in-out infinite;
}

@keyframes scroll-pulse {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .hero__scroll-line {
    animation: none;
  }
}

@media (max-width: 640px) {
  .hero__content {
    padding-bottom: 88px;
  }
}
</style>
