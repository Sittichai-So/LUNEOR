<script setup lang="ts">
const steps = [
  {
    n: '01',
    title: 'Composed',
    text: 'Each scent is built in three layers — top, heart and base — so it opens, settles and lingers in turn.'
  },
  {
    n: '02',
    title: 'Hand-Poured',
    text: 'Fragrance is poured by hand into hand-blown glass, then sealed and finished one bottle at a time.'
  },
  {
    n: '03',
    title: 'Braided & Hung',
    text: 'A braided wooden cap is tied on last, ready to hang quietly from any mirror in any car.'
  }
]
</script>

<template>
  <section id="philosophy" class="section philosophy">
    <div class="container philosophy__grid">
      <div class="philosophy__copy" v-reveal>
        <p class="kicker eyebrow-line">Our Philosophy</p>
        <h2 class="philosophy__title">An art of quiet luxury</h2>
        <p class="philosophy__text">
          LUNEOR began with a simple idea: the inside of a car deserves the same care
          as any room in a home. Every bottle is hand-finished in glass, capped in
          braided wood, and filled with a fragrance composed in three unfolding
          layers — so what greets you in the morning still lingers, changed, by
          evening.
        </p>
        <p class="philosophy__text">
          No two drives are the same. We simply make sure the scent that fills
          them is worth remembering.
        </p>
        <p class="philosophy__quote">"Scent that drives memories."</p>
        <p class="philosophy__quote-th" lang="th">"กลิ่นหอมที่ขับเคลื่อนความทรงจำ"</p>
      </div>

      <div class="philosophy__art" v-reveal>
        <div class="philosophy__frame">
          <img src="~/assets/images/crop/lockup.png" alt="LUNEOR — Car Perfume" />
        </div>
      </div>
    </div>

    <div class="container philosophy__process">
      <p class="kicker eyebrow-line philosophy__process-kicker" v-reveal>How It's Made</p>
      <div class="process">
        <div v-for="(step, i) in steps" :key="step.n" class="process__step" v-reveal :style="{ transitionDelay: `${i * 110}ms` }">
          <span class="process__index">{{ step.n }}</span>
          <h3 class="process__title">{{ step.title }}</h3>
          <p class="process__text">{{ step.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.philosophy {
  background: var(--cream-deep);
}

.philosophy__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(40px, 8vw, 100px);
  align-items: center;
}

.philosophy__title {
  font-size: clamp(32px, 4.4vw, 46px);
  margin-block: 16px 24px;
  max-width: 12ch;
}

.philosophy__text {
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 1.8;
  max-width: 46ch;
  margin-bottom: 18px;
}

.philosophy__quote {
  margin-top: 28px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 22px;
  color: var(--gold-dark);
}

.philosophy__quote-th {
  margin-top: 8px;
  font-size: 14px;
  color: var(--ink-soft);
  opacity: 0.8;
}

.philosophy__frame {
  background: var(--paper);
  border-radius: 6px;
  padding: clamp(16px, 3vw, 32px);
  box-shadow: 0 30px 70px -30px rgba(42, 34, 28, 0.35);
}

.philosophy__frame img {
  width: 100%;
}

.philosophy__process {
  margin-top: clamp(72px, 10vw, 120px);
  padding-top: clamp(56px, 8vw, 88px);
  border-top: 1px solid rgba(42, 34, 28, 0.1);
  text-align: center;
}

.philosophy__process-kicker {
  margin-bottom: clamp(36px, 5vw, 56px);
}

.process {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.process__step {
  text-align: center;
  padding-inline: 16px;
}

.process__index {
  display: block;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 32px;
  color: var(--gold);
  margin-bottom: 12px;
}

.process__title {
  font-size: 19px;
  margin-bottom: 10px;
}

.process__text {
  color: var(--ink-soft);
  font-size: 13.5px;
  line-height: 1.7;
  max-width: 30ch;
  margin-inline: auto;
}

@media (max-width: 900px) {
  .philosophy__grid {
    grid-template-columns: 1fr;
  }

  .philosophy__art {
    order: -1;
    max-width: 360px;
    margin-inline: auto;
  }

  .process {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
