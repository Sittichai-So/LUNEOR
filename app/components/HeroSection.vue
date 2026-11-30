<template>
  <section id="top" class="hero">
    <div class="hero__grid container">
      <div class="hero__copy">
        <img src="~/assets/images/crop/icon-alpha.png" alt="" class="hero__mark" />
        <p class="hero__kicker">Luxury Car Fragrance</p>
        <h1 class="hero__title">
          Scent that<br />
          <em>drives memories</em>
        </h1>
        <p class="hero__lede">
          A handcrafted scent in a glass bottle — hung quietly from the mirror,
          it turns every drive into something worth remembering.
        </p>
        <p class="hero__lede-th" lang="th">น้ำหอมรถยนต์แฮนด์เมด กลิ่นหอมที่ขับเคลื่อนความทรงจำในทุกการเดินทาง</p>

        <div class="hero__actions">
          <BuyButton />
          <a href="#collection" class="btn-link hero__link">Discover the Collection</a>
        </div>
      </div>

      <div class="hero__visual">
        <span class="hero__arch-line" aria-hidden="true" />
        <div class="hero__arch">
          <img
            src="~/assets/images/crop/hero-bottle.jpg"
            alt="LUNEOR car perfume — glass bottle with braided wooden cap"
            fetchpriority="high"
            class="hero__img brand-photo"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse 60% 70% at 78% 55%, rgba(171, 133, 71, 0.16), transparent 70%),
    var(--black);
  color: var(--cream);
  padding-top: var(--header-h);
}

.hero__grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(40px, 6vw, 96px);
  padding-block: clamp(40px, 7vh, 88px);
}

.hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero__copy > * {
  animation: hero-in 1.2s var(--ease) both;
}

.hero__copy > :nth-child(2) { animation-delay: 0.08s; }
.hero__copy > :nth-child(3) { animation-delay: 0.16s; }
.hero__copy > :nth-child(4) { animation-delay: 0.28s; }
.hero__copy > :nth-child(5) { animation-delay: 0.36s; }
.hero__copy > :nth-child(6) { animation-delay: 0.46s; }

.hero__mark {
  width: 40px;
  height: auto;
  margin-bottom: 28px;
}

.hero__kicker {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--gold-light);
  margin-bottom: 20px;
}

.hero__title {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(44px, 6.2vw, 88px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  color: var(--cream);
  margin-bottom: 28px;
}

.hero__title em {
  font-style: italic;
  color: var(--gold-light);
}

.hero__lede {
  max-width: 44ch;
  font-size: clamp(15px, 1.25vw, 17px);
  line-height: 1.75;
  color: rgba(250, 243, 234, 0.82);
}

.hero__lede-th {
  max-width: 44ch;
  margin-top: 10px;
  font-size: 15px;
  color: rgba(250, 243, 234, 0.7);
}

.hero__actions {
  margin-top: 40px;
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}

.hero__link {
  color: var(--cream);
}

.hero__link:hover {
  color: var(--gold-light);
}

.hero__visual {
  position: relative;
  justify-self: center;
  width: min(100%, 460px);
  animation: hero-in 1.4s var(--ease) 0.2s both;
}

.hero__arch {
  position: relative;
  aspect-ratio: 690 / 806;
  border-radius: 999px 999px var(--radius-md) var(--radius-md);
  overflow: hidden;
  box-shadow: 0 60px 120px -50px rgba(0, 0, 0, 0.9);
}

.hero__arch-line {
  position: absolute;
  inset: -14px -14px -14px -14px;
  border: 1px solid rgba(217, 189, 139, 0.35);
  border-radius: 999px 999px calc(var(--radius-md) + 14px) calc(var(--radius-md) + 14px);
  pointer-events: none;
}

.hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% center;
}

@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__copy > *,
  .hero__visual {
    animation: none;
  }
}

@media (max-width: 840px) {
  .hero {
    min-height: auto;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-block: 16px 64px;
  }

  .hero__visual {
    order: -1;
    width: min(56vw, 300px);
    margin-top: 18px;
  }

  .hero__copy {
    align-items: center;
    text-align: center;
  }

  .hero__mark {
    display: none;
  }

  .hero__title {
    font-size: clamp(40px, 11vw, 60px);
    margin-bottom: 20px;
  }

  .hero__actions {
    flex-direction: column;
    gap: 14px;
    width: 100%;
    margin-top: 32px;
  }

  .hero__actions .btn {
    width: 100%;
    max-width: 360px;
  }
}
</style>
