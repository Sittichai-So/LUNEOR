<script setup lang="ts">
import { LINE_NAME, LINE_URL, PHONE, PHONE_HREF, SHOP_URL } from '~/data/site'
</script>

<template>
  <section id="contact" class="section contact" lang="th">
    <div class="container contact__inner">
      <p class="kicker eyebrow-line" v-reveal>ติดต่อเรา</p>
      <h2 class="contact__title" v-reveal>พร้อมให้บริการและตอบทุกคำถาม</h2>
      <p class="contact__sub" v-reveal>สอบถามข้อมูลสินค้า สั่งซื้อ หรือเป็นตัวแทนจำหน่าย ติดต่อเราได้ตามช่องทางด้านล่าง</p>

      <div class="contact__methods">
        <a :href="SHOP_URL" target="_blank" rel="noopener" class="contact__method contact__method--shop" v-reveal>
          <span class="contact__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
              <path d="M9 10V6.5a3 3 0 0 1 6 0V10" stroke-linecap="round" />
            </svg>
          </span>
          <span class="contact__label">สั่งซื้อออนไลน์</span>
          <span class="contact__value">Shopee</span>
        </a>

        <a :href="PHONE_HREF" class="contact__method" v-reveal :style="{ transitionDelay: '90ms' }">
          <span class="contact__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z" />
            </svg>
          </span>
          <span class="contact__label">โทรศัพท์</span>
          <span class="contact__value">{{ PHONE }}</span>
        </a>

        <component
          :is="LINE_URL ? 'a' : 'div'"
          :href="LINE_URL || undefined"
          :target="LINE_URL ? '_blank' : undefined"
          :rel="LINE_URL ? 'noopener' : undefined"
          class="contact__method"
          v-reveal
          :style="{ transitionDelay: '180ms' }"
        >
          <span class="contact__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M21 11.5c0 4.7-4 8.5-9 8.5-1 0-1.9-.1-2.8-.4L4 21l1.3-3.9C4.5 15.8 4 14.4 4 12.9 4 7.7 8.5 4 13 4s8 3.4 8 7.5Z" />
              <path d="M8.5 11.5h7M8.5 14.2h4.5" stroke-linecap="round" />
            </svg>
          </span>
          <span class="contact__label">Line OA</span>
          <span class="contact__value">{{ LINE_NAME }}</span>
        </component>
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
  width: 220px;
  padding: 32px 20px;
  background: var(--paper);
  border: 1px solid rgba(171, 133, 71, 0.18);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 50px -30px rgba(42, 34, 28, 0.3);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}

a.contact__method:hover {
  border-color: var(--gold);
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
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.contact__value {
  font-family: var(--font-display);
  font-size: 19px;
  color: var(--ink);
}

.contact__method--shop {
  background: var(--black);
  border-color: var(--black);
}

.contact__method--shop .contact__icon {
  color: var(--gold-light);
  border-color: var(--gold-light);
}

.contact__method--shop .contact__label {
  color: rgba(250, 243, 234, 0.7);
}

.contact__method--shop .contact__value {
  color: var(--cream);
}

@media (max-width: 720px) {
  .contact__methods {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
  }

  .contact__method {
    width: 100%;
    flex-direction: row;
    gap: 16px;
    padding: 18px 20px;
    text-align: left;
  }

  .contact__icon {
    margin-bottom: 0;
    flex: none;
  }

  .contact__label {
    order: 2;
    margin-left: auto;
  }
}
</style>
