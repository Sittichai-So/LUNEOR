<template>
  <section id="journey" class="cta">
    <div class="cta__banner" v-reveal>
      <img src="~/assets/images/crop/cta-banner.jpg" alt="LUNEOR — Scent that drives memories" loading="lazy" />
    </div>

    <div class="container cta__foot" v-reveal>
      <h2 class="cta__title">Ready for the drive?</h2>
      <p class="cta__text">
        Five scents, one journey each — find the one that feels like yours.
      </p>
      <div class="cta__actions">
        <BuyButton />
        <a href="#collection" class="btn btn-outline">Explore the Collection</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--cream);
  padding-top: clamp(72px, 10vw, 140px);
  padding-bottom: clamp(72px, 10vw, 140px);
}

.cta__banner {
  width: 100%;
  overflow: hidden;
}

.cta__banner img {
  width: 100%;
  height: auto;
}

.cta__foot {
  text-align: center;
  padding-top: clamp(48px, 7vw, 72px);
}

.cta__title {
  font-size: clamp(30px, 4vw, 44px);
  margin-bottom: 14px;
}

.cta__text {
  color: var(--ink-soft);
  font-size: 16px;
  margin-bottom: 32px;
}

.cta__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

@media (max-width: 640px) {
  .cta__actions .btn {
    width: 100%;
    max-width: 360px;
  }
}
</style>
