<script setup lang="ts">
const values = [
  {
    label: 'Premium Quality',
    text: 'Carefully selected ingredients, blended for a refined finish.'
  },
  {
    label: 'Long Lasting',
    text: 'Lasts 4–6 weeks per 8 ml bottle — a quiet fragrance, mile after mile.'
  },
  {
    label: 'Every Journey',
    text: 'Hangs beautifully from any car mirror — or anywhere at home.'
  }
]
</script>

<template>
  <section class="values">
    <div class="container values__grid">
      <div v-for="(value, i) in values" :key="value.label" class="values__item" v-reveal :style="{ transitionDelay: `${i * 90}ms` }">
        <span class="values__index">0{{ i + 1 }}</span>
        <div>
          <h3 class="values__label">{{ value.label }}</h3>
          <p class="values__text">{{ value.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.values {
  padding-block: 56px;
  border-top: 1px solid rgba(42, 34, 28, 0.08);
  border-bottom: 1px solid rgba(42, 34, 28, 0.08);
}

.values__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.values__item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.values__index {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 22px;
  color: var(--gold);
  line-height: 1;
  padding-top: 3px;
}

.values__label {
  font-size: 15px;
  letter-spacing: 0.06em;
  margin-bottom: 6px;
}

.values__text {
  font-size: 15px;
  color: var(--ink-soft);
  line-height: 1.6;
  max-width: 30ch;
}

@media (max-width: 780px) {
  .values__grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
