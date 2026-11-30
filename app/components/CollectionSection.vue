<script setup lang="ts">
import { scents } from '~/data/scents'
</script>

<template>
  <section id="collection" class="section collection">
    <div class="container">
      <div class="collection__head" v-reveal>
        <p class="kicker eyebrow-line">Five Signature Scents</p>
        <h2 class="collection__title">The Collection</h2>
        <p class="collection__intro">
          Each bottle is finished by hand and paired with a fragrance built in three
          layers — top, heart and base — so the scent evolves gently over the length
          of every drive. Select a bottle to explore its full fragrance pyramid.
        </p>
        <p class="collection__intro-th" lang="th">
          น้ำหอมรถยนต์ 5 กลิ่นซิกเนเจอร์ ผสมผสานหัวน้ำหอมคุณภาพพรีเมียมสามชั้น
          เพื่อกลิ่นหอมที่ค่อย ๆ คลี่คลายตลอดการเดินทาง
        </p>
      </div>

      <div class="collection__grid">
        <NuxtLink
          v-for="(scent, i) in scents"
          :key="scent.id"
          :to="`/scent/${scent.id}`"
          class="scent-card"
          v-reveal
          :class="i < 3 ? 'scent-card--third' : 'scent-card--half'"
          :style="{ transitionDelay: `${(i < 3 ? i : i - 3) * 110}ms` }"
        >
          <div class="scent-card__frame">
            <img :src="scent.image" :alt="`LUNEOR ${scent.name} car perfume`" class="brand-photo" loading="lazy" />
            <span class="scent-card__veil">
              <span class="scent-card__cta">View Details</span>
            </span>
          </div>
          <div class="scent-card__body">
            <span class="scent-card__dot" :style="{ background: scent.color }" />
            <h3 class="scent-card__name">{{ scent.name }}</h3>
            <p class="scent-card__desc">{{ scent.descriptor }}</p>
            <p class="scent-card__desc-th" lang="th">{{ scent.descriptorTh }}</p>
            <p class="scent-card__notes">{{ scent.notes.top.join(' · ') }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.collection {
  background: var(--cream);
}

.collection__head {
  max-width: 640px;
  margin-inline: auto;
  text-align: center;
  margin-bottom: clamp(48px, 7vw, 80px);
}

.collection__title {
  font-size: clamp(34px, 5vw, 52px);
  margin-block: 16px 18px;
}

.collection__intro {
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 1.75;
}

.collection__intro-th {
  color: var(--ink-soft);
  font-size: 15px;
  margin-top: 12px;
}

.collection__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  column-gap: clamp(24px, 3vw, 40px);
  row-gap: clamp(56px, 6vw, 80px);
}

.scent-card--third {
  grid-column: span 2;
}

.scent-card--half {
  grid-column: span 3;
}

.scent-card--half .scent-card__frame {
  aspect-ratio: 16 / 10;
}

.scent-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.scent-card__frame {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 2px;
  aspect-ratio: 4 / 5;
  clip-path: inset(0 0 100% 0);
  transition: clip-path 1s var(--ease) 0.1s, box-shadow 0.4s var(--ease);
}

.scent-card[data-reveal].is-visible .scent-card__frame {
  clip-path: inset(0 0 0% 0);
}

.scent-card:hover .scent-card__frame {
  box-shadow: 0 26px 50px -24px rgba(42, 34, 28, 0.4);
}

.scent-card__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s var(--ease);
}

.scent-card:hover .scent-card__frame img {
  transform: scale(1.04);
}

.scent-card__veil {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 22px;
  background: linear-gradient(to top, rgba(12, 10, 8, 0.55), transparent 55%);
  opacity: 0;
  transition: opacity 0.4s var(--ease);
}

.scent-card:hover .scent-card__veil {
  opacity: 1;
}

.scent-card__cta {
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--cream);
  padding: 10px 22px;
  border: 1px solid rgba(250, 243, 234, 0.7);
  border-radius: 2px;
  transform: translateY(10px);
  transition: transform 0.4s var(--ease);
}

.scent-card:hover .scent-card__cta {
  transform: translateY(0);
}

.scent-card__body {
  padding-top: 22px;
  display: flex;
  flex-direction: column;
}

.scent-card__dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  margin-bottom: 12px;
}

.scent-card__name {
  font-family: var(--font-display);
  font-size: clamp(24px, 2.2vw, 30px);
  margin-bottom: 8px;
}

.scent-card__desc {
  font-size: 15px;
  color: var(--ink-soft);
  line-height: 1.65;
  margin-bottom: 4px;
}

.scent-card__desc-th {
  font-size: 14px;
  color: var(--ink-soft);
  margin-bottom: 12px;
}

.scent-card__notes {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-dark);
}

/* Tablet & mobile: swipeable rail instead of a grid with an orphan card */
@media (max-width: 1023px) {
  .collection__grid {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 32px;
    margin-inline: -32px;
    padding: 0 32px 12px;
    scrollbar-width: none;
  }

  .collection__grid::-webkit-scrollbar {
    display: none;
  }

  .scent-card,
  .scent-card--third,
  .scent-card--half {
    flex: 0 0 min(44vw, 360px);
    scroll-snap-align: start;
  }

  .scent-card--half .scent-card__frame {
    aspect-ratio: 4 / 5;
  }

  .scent-card__veil {
    display: none;
  }

  /* cards off to the side stay visible so the next one peeks in */
  .scent-card[data-reveal] {
    opacity: 1;
    transform: none;
  }

  .scent-card__frame {
    clip-path: none;
  }
}

@media (max-width: 640px) {
  .collection__grid {
    scroll-padding-inline: 20px;
    margin-inline: -20px;
    padding-inline: 20px;
  }

  .scent-card,
  .scent-card--third,
  .scent-card--half {
    flex-basis: 78vw;
  }
}
</style>
