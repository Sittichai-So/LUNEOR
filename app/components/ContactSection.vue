<template>
  <section id="contact" class="section contact" lang="th">
    <div class="container contact__inner">
      <p class="kicker eyebrow-line" v-reveal>ติดต่อเรา</p>
      <h2 class="contact__title" v-reveal>พร้อมให้บริการและตอบทุกคำถาม</h2>
      <p class="contact__sub" v-reveal>สอบถามข้อมูลสินค้า สั่งซื้อ หรือเป็นตัวแทนจำหน่าย ติดต่อเราได้ตามช่องทางด้านล่าง</p>

      <div class="contact__methods">
        <a href="tel:0803329728" class="contact__method" v-reveal>
          <span class="contact__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z" />
            </svg>
          </span>
          <span class="contact__label">โทรศัพท์</span>
          <span class="contact__value">080-332-9728</span>
        </a>

        <div class="contact__method" v-reveal :style="{ transitionDelay: '90ms' }">
          <span class="contact__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M21 11.5c0 4.7-4 8.5-9 8.5-1 0-1.9-.1-2.8-.4L4 21l1.3-3.9C4.5 15.8 4 14.4 4 12.9 4 7.7 8.5 4 13 4s8 3.4 8 7.5Z" />
              <path d="M8.5 11.5h7M8.5 14.2h4.5" stroke-linecap="round" />
            </svg>
          </span>
          <span class="contact__label">Line OA</span>
          <span class="contact__value">LUNEOR SHOP</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--cream-deep);
}

.contact__inner {
  text-align: center;
  max-width: 640px;
  margin-inline: auto;
}

.contact__title {
  font-size: clamp(30px, 4.4vw, 42px);
  margin-block: 14px 12px;
}

.contact__sub {
  color: var(--ink-soft);
  font-size: 14.5px;
  line-height: 1.75;
  margin-bottom: clamp(36px, 5vw, 52px);
}

.contact__methods {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.contact__method {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 200px;
  padding: 28px 20px;
  background: var(--paper);
  border-radius: 8px;
  box-shadow: 0 24px 50px -30px rgba(42, 34, 28, 0.3);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}

.contact__method:hover {
  transform: translateY(-4px);
  box-shadow: 0 30px 60px -26px rgba(42, 34, 28, 0.4);
}

.contact__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--gold);
  color: var(--gold-dark);
  margin-bottom: 6px;
}

.contact__icon svg {
  width: 19px;
  height: 19px;
}

.contact__label {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.contact__value {
  font-family: var(--font-display);
  font-size: 19px;
  color: var(--ink);
}
</style>
