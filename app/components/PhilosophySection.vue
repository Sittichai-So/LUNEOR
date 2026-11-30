<script setup lang="ts">
const steps = [
  {
    n: 'I',
    title: 'Composed',
    text: 'Each scent is built in three layers — top, heart and base — so it opens, settles and lingers in turn.'
  },
  {
    n: 'II',
    title: 'Hand-Poured',
    text: 'Fragrance is poured by hand into hand-blown glass, then sealed and finished one bottle at a time.'
  },
  {
    n: 'III',
    title: 'Braided & Hung',
    text: 'A braided wooden cap is tied on last, ready to hang quietly from any mirror in any car.'
  }
]
</script>

<template>
  <section id="philosophy" class="section philosophy">
    <div class="container philosophy__grid">
      <div class="philosophy__head" v-reveal>
        <p class="kicker eyebrow-line">Our Philosophy</p>
        <h2 class="philosophy__title">An art of <em>quiet luxury</em></h2>
      </div>

      <div class="philosophy__copy" v-reveal>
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
      </div>
    </div>

    <figure class="container philosophy__quote-wrap" v-reveal>
      <blockquote class="philosophy__quote">“Scent that drives memories.”</blockquote>
      <figcaption class="philosophy__quote-th" lang="th">กลิ่นหอมที่ขับเคลื่อนความทรงจำ</figcaption>
    </figure>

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
  background: var(--cream);
}

.philosophy__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(32px, 8vw, 120px);
  align-items: start;
}

.philosophy__title {
  font-size: clamp(40px, 5.6vw, 72px);
  font-weight: 400;
  line-height: 1.05;
  margin-top: 18px;
  max-width: 10ch;
}

.philosophy__title em {
  color: var(--gold-dark);
}

.philosophy__copy {
  padding-top: clamp(0px, 4vw, 56px);
}

.philosophy__text {
  color: var(--ink-soft);
  font-size: 16px;
  line-height: 1.85;
  max-width: 48ch;
  margin-bottom: 18px;
}

.philosophy__quote-wrap {
  margin-block: clamp(72px, 10vw, 128px) 0;
  text-align: center;
}

.philosophy__quote {
  margin: 0;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(34px, 5.4vw, 68px);
  line-height: 1.1;
  color: var(--ink);
}

.philosophy__quote-th {
  margin-top: 16px;
  font-size: 16px;
  color: var(--gold-dark);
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
  font-size: 26px;
  color: var(--gold);
  margin-bottom: 12px;
}

.process__title {
  font-size: 19px;
  margin-bottom: 10px;
}

.process__text {
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 1.7;
  max-width: 30ch;
  margin-inline: auto;
}

@media (max-width: 900px) {
  .philosophy__grid {
    grid-template-columns: 1fr;
  }


  .process {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
