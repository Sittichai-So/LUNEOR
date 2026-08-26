<script setup lang="ts">
import { scents } from '~/data/scents'

const route = useRoute()
const index = computed(() => scents.findIndex((s) => s.id === route.params.id))

if (index.value === -1) {
  throw createError({ statusCode: 404, statusMessage: 'Scent not found', fatal: true })
}

// Every link into this page is generated from `scents` itself (collection
// cards, related cards), so `index` can only be -1 on the very first
// synchronous check above — by the time `scent` is read, a match is
// guaranteed. The assertion tells TS what that guard already established.
const scent = computed(() => scents[index.value]!)
const related = computed(() => scents.filter((s) => s.id !== scent.value.id))

const activeImage = ref(0)
watch(
  () => scent.value.id,
  () => {
    activeImage.value = 0
  }
)

const tiers = computed(() => [
  { n: 'I', label: 'Top Notes', hint: 'The first impression', items: scent.value.notes.top },
  { n: 'II', label: 'Heart Notes', hint: 'What it settles into', items: scent.value.notes.heart },
  { n: 'III', label: 'Base Notes', hint: 'What lingers longest', items: scent.value.notes.base }
])

useSeoMeta({
  title: () => `${scent.value.name} — LUNEOR Car Perfume`,
  description: () => scent.value.descriptor,
  ogTitle: () => `${scent.value.name} — LUNEOR Car Perfume`,
  ogDescription: () => scent.value.descriptor
})
</script>

<template>
  <main class="scent-page">
    <!-- Hero stage — large floating, gently tilting product shot -->
    <section class="stage">
      <div class="stage__backdrop" aria-hidden="true">
        <span class="stage__glow" :style="{ background: scent.color }" />
      </div>

      <div class="container stage__head">
        <NuxtLink to="/#collection" class="stage__back">← Back to Collection</NuxtLink>
        <span class="stage__dot" :style="{ background: scent.color }" />
        <p class="kicker">{{ scent.mood }}</p>
        <h1 class="stage__name">{{ scent.name }}</h1>
        <p class="stage__name-th" lang="th">{{ scent.nameTh }}</p>
        <p class="stage__descriptor">{{ scent.descriptor }}</p>
        <p class="stage__descriptor-th" lang="th">{{ scent.descriptorTh }}</p>
      </div>

      <div class="stage__visual">
        <div class="stage__float">
          <div class="stage__tilt" v-tilt="14">
            <div class="stage__frame">
              <img
                v-for="(shot, gi) in scent.gallery"
                :key="shot.image"
                :src="shot.image"
                :alt="`LUNEOR ${scent.name} — ${shot.label}`"
                class="stage__image brand-photo"
                :class="{ 'is-active': gi === activeImage }"
              />
            </div>
          </div>
        </div>
        <div class="stage__shadow" aria-hidden="true" />

        <div class="stage__thumbs" role="tablist" aria-label="Product photos">
          <button
            v-for="(shot, gi) in scent.gallery"
            :key="shot.image"
            type="button"
            role="tab"
            class="stage__thumb"
            :class="{ 'is-active': gi === activeImage }"
            :aria-selected="gi === activeImage"
            :aria-label="shot.label"
            @click="activeImage = gi"
          >
            <img :src="shot.image" :alt="shot.label" class="brand-photo" />
          </button>
        </div>
      </div>

      <a href="#pyramid" class="stage__scroll" aria-label="Scroll to fragrance notes">
        <span class="stage__scroll-line" />
        Notes
      </a>
    </section>

    <!-- Story -->
    <section class="section story">
      <div class="container">
        <p class="story__text" v-reveal>{{ scent.story }}</p>
        <p class="story__text-th" lang="th" v-reveal>{{ scent.storyTh }}</p>
      </div>
    </section>

    <!-- Fragrance pyramid — sticky visual, scrolling notes -->
    <section id="pyramid" class="section pyramid">
      <div class="container pyramid__grid">
        <div class="pyramid__sticky" v-reveal>
          <div class="pyramid__frame">
            <img :src="scent.gallery[2].image" :alt="scent.gallery[2].label" class="brand-photo" />
          </div>
        </div>

        <div class="pyramid__tiers">
          <p class="kicker eyebrow-line" v-reveal>Fragrance Pyramid</p>
          <h2 class="pyramid__title" v-reveal>How {{ scent.name }} Unfolds</h2>

          <div v-for="(tier, i) in tiers" :key="tier.label" class="tier" v-reveal :style="{ transitionDelay: `${i * 100}ms` }">
            <span class="tier__index">{{ tier.n }}</span>
            <div class="tier__body">
              <span class="tier__label">{{ tier.label }}</span>
              <span class="tier__hint">{{ tier.hint }}</span>
              <ul class="tier__list">
                <li v-for="note in tier.items" :key="note" :style="{ '--tier-color': scent.color }">{{ note }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related scents -->
    <section class="section related">
      <div class="container">
        <p class="kicker eyebrow-line" v-reveal>Explore More</p>
        <h2 class="related__title" v-reveal>The Rest of the Collection</h2>

        <div class="related__row">
          <NuxtLink
            v-for="(r, i) in related"
            :key="r.id"
            :to="`/scent/${r.id}`"
            class="related__card"
            v-reveal
            :style="{ transitionDelay: `${i * 80}ms` }"
          >
            <span class="related__frame" v-tilt="6">
              <img :src="r.image" :alt="`LUNEOR ${r.name} car perfume`" class="brand-photo" loading="lazy" />
              <span class="related__veil">
                <span class="related__cta">View Details</span>
              </span>
            </span>
            <span class="related__dot" :style="{ background: r.color }" />
            <span class="related__name">{{ r.name }}</span>
          </NuxtLink>
        </div>

        <div class="related__cta">
          <NuxtLink to="/#collection" style="color:chocolate" class="btn btn-outline">View Full Collection</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.scent-page {
  background: var(--cream);
}

/* Stage ------------------------------------------------------------------ */

.stage {
  position: relative;
  overflow: hidden;
  padding-top: clamp(120px, 16vw, 180px);
  padding-bottom: clamp(48px, 6vw, 72px);
}

.stage__backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stage__glow {
  width: min(60vw, 620px);
  height: min(60vw, 620px);
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.28;
}

.stage__head {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stage__back {
  align-self: flex-start;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: clamp(28px, 5vw, 48px);
  transition: color 0.3s var(--ease);
}

.stage__back:hover {
  color: var(--gold-dark);
}

.stage__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-bottom: 14px;
}

.stage__name {
  font-size: clamp(44px, 8vw, 84px);
  margin-block: 12px 4px;
}

.stage__name-th {
  font-size: 15px;
  letter-spacing: 0.1em;
  color: var(--gold-dark);
  margin-bottom: 16px;
}

.stage__descriptor {
  max-width: 46ch;
  color: var(--ink-soft);
  font-size: 16px;
  line-height: 1.7;
}

.stage__descriptor-th {
  max-width: 42ch;
  color: var(--ink-soft);
  opacity: 0.75;
  font-size: 13.5px;
  line-height: 1.7;
  margin-top: 8px;
}

.stage__visual {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: clamp(24px, 5vw, 48px);
}

.stage__float {
  animation: stage-float 6s ease-in-out infinite;
}

.stage__tilt {
  width: min(78vw, 380px);
}

.stage__frame {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 50px 90px -30px rgba(12, 10, 8, 0.4);
}

.stage__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.6s var(--ease);
}

.stage__image.is-active {
  opacity: 1;
}

.stage__thumbs {
  display: flex;
  gap: 12px;
  margin-top: clamp(20px, 3vw, 28px);
}

.stage__thumb {
  width: 56px;
  height: 56px;
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid transparent;
  background: none;
  cursor: pointer;
  opacity: 0.55;
  transition: opacity 0.3s var(--ease), border-color 0.3s var(--ease), transform 0.3s var(--ease);
}

.stage__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.stage__thumb:hover {
  opacity: 0.85;
  transform: translateY(-2px);
}

.stage__thumb.is-active {
  opacity: 1;
  border-color: var(--gold);
}

.stage__shadow {
  width: min(50vw, 260px);
  height: 28px;
  margin-top: 18px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(12, 10, 8, 0.28), transparent 75%);
  animation: stage-shadow 6s ease-in-out infinite;
}

@keyframes stage-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-18px); }
}

@keyframes stage-shadow {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.82); opacity: 0.6; }
}

@media (prefers-reduced-motion: reduce) {
  .stage__float,
  .stage__shadow {
    animation: none;
  }
}

.stage__scroll {
  position: relative;
  z-index: 1;
  margin: clamp(40px, 6vw, 64px) auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: fit-content;
  color: var(--ink-soft);
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.stage__scroll-line {
  width: 1px;
  height: 30px;
  background: linear-gradient(to bottom, rgba(42, 34, 28, 0.05), var(--gold));
  animation: scroll-pulse 2.2s ease-in-out infinite;
}

@keyframes scroll-pulse {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .stage__scroll-line {
    animation: none;
  }
}

/* Story -------------------------------------------------------------------- */

.story {
  padding-block: clamp(48px, 7vw, 88px);
}

.story__text {
  max-width: 760px;
  text-align: center;
  margin-inline: auto;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(20px, 3vw, 28px);
  line-height: 1.6;
  color: var(--ink);
}

.story__text-th {
  max-width: 640px;
  text-align: center;
  margin: 18px auto 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-soft);
}

/* Pyramid ------------------------------------------------------------------ */

.pyramid {
  background: var(--cream-deep);
}

.pyramid__grid {
  display: grid;
  grid-template-columns: 0.85fr 1fr;
  gap: clamp(40px, 7vw, 96px);
}

.pyramid__sticky {
  position: sticky;
  top: 110px;
  align-self: start;
}

.pyramid__frame {
  background: var(--paper);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 30px 70px -32px rgba(42, 34, 28, 0.35);
}

.pyramid__title {
  font-size: clamp(28px, 4vw, 38px);
  margin-block: 14px 44px;
  max-width: 14ch;
}

.tier {
  display: flex;
  gap: 20px;
  padding-block: 26px;
  border-top: 1px solid rgba(42, 34, 28, 0.1);
}

.tier:last-child {
  border-bottom: 1px solid rgba(42, 34, 28, 0.1);
}

.tier__index {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 22px;
  color: var(--gold);
  line-height: 1;
  min-width: 1.4ch;
}

.tier__body {
  display: flex;
  flex-direction: column;
}

.tier__label {
  font-size: 18px;
  font-family: var(--font-display);
  margin-bottom: 2px;
}

.tier__hint {
  font-size: 12px;
  color: var(--ink-soft);
  margin-bottom: 14px;
}

.tier__list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
}

.tier__list li {
  font-size: 12px;
  letter-spacing: 0.04em;
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--cream-deep);
  background: color-mix(in srgb, var(--tier-color) 14%, var(--paper));
  color: var(--ink);
}

@media (max-width: 860px) {
  .pyramid__grid {
    grid-template-columns: 1fr;
  }

  .pyramid__sticky {
    position: static;
    max-width: 340px;
    margin-inline: auto;
  }
}

/* Related ------------------------------------------------------------------ */

.related__title {
  font-size: clamp(28px, 4vw, 38px);
  margin-block: 14px clamp(36px, 5vw, 56px);
  max-width: 16ch;
}

.related__row {
  display: flex;
  gap: 28px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-snap-type: x proximity;
}

@media (min-width: 1100px) {
  .related__row {
    justify-content: center;
  }
}

.related__card {
  flex: 0 0 auto;
  width: 220px;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
}

.related__frame {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 6px;
  aspect-ratio: 4 / 5;
  margin-bottom: 14px;
  box-shadow: 0 20px 40px -22px rgba(42, 34, 28, 0.35);
  transition: box-shadow 0.4s var(--ease);
}

.related__card:hover .related__frame {
  box-shadow: 0 26px 50px -22px rgba(42, 34, 28, 0.45);
}

.related__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease);
}

.related__card:hover .related__frame img {
  transform: scale(1.08);
}

.related__veil {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 18px;
  background: linear-gradient(to top, rgba(12, 10, 8, 0.55), transparent 55%);
  opacity: 0;
  transition: opacity 0.4s var(--ease);
}

.related__card:hover .related__veil {
  opacity: 1;
}

.related__cta {
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--cream);
  padding: 8px 18px;
  border: 1px solid rgba(250, 243, 234, 0.7);
  border-radius: 999px;
  transform: translateY(8px);
  transition: transform 0.4s var(--ease);
}

.related__card:hover .related__cta {
  transform: translateY(0);
}

.related__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-bottom: 8px;
}

.related__name {
  font-family: var(--font-display);
  font-size: 17px;
}

.related__cta {
  margin-top: clamp(40px, 6vw, 64px);
  text-align: center;
}
</style>
