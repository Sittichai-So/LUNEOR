<script setup lang="ts">
import { LINE_NAME, LINE_URL, PHONE, PHONE_HREF, SHOP_URL } from '~/data/site'

const year = new Date().getFullYear()

const links = [
  { to: '/#collection', label: 'Collection' },
  { to: '/#philosophy', label: 'Philosophy' },
  { to: '/#order', label: 'Pricing' },
  { to: '/', label: 'Back to Top' }
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <img src="~/assets/images/crop/icon-alpha.png" alt="" class="footer__mark" />
        <span class="footer__word">LUNEOR</span>
        <p class="footer__tagline">Scent that drives memories.</p>
      </div>

      <nav class="footer__nav">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      </nav>

      <div class="footer__contact" lang="th">
        <span class="footer__contact-title">ติดต่อเรา</span>
        <a :href="SHOP_URL" target="_blank" rel="noopener" class="footer__contact-line footer__shop">สั่งซื้อที่ Shopee →</a>
        <a :href="PHONE_HREF" class="footer__contact-line">โทร. {{ PHONE }}</a>
        <a v-if="LINE_URL" :href="LINE_URL" target="_blank" rel="noopener" class="footer__contact-line">Line OA: {{ LINE_NAME }}</a>
        <span v-else class="footer__contact-line">Line OA: {{ LINE_NAME }}</span>
      </div>
    </div>

    <div class="container footer__bottom">
      <p class="footer__legal" lang="th">
        ผลิตโดย บริษัท เอสเท่แคร์ คอสเมซูทิคอล แอนด์ ซัพพลีเมนทารี่ จำกัด
        76/3 หมู่ที่ 2 ตำบลโมถ่าย อำเภอไชยา จ.สุราษฎร์ธานี 84110 ·
        จำหน่ายโดย LUNEOR ลูเนออร์
      </p>
      <span>© {{ year }} LUNEOR Car Perfume. All rights reserved.</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--black);
  color: rgba(250, 243, 234, 0.75);
  padding-top: 64px;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 32px;
  padding-bottom: 40px;
}

.footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.footer__mark {
  width: 34px;
  margin-bottom: 12px;
}

.footer__word {
  font-family: var(--font-display);
  font-size: 22px;
  letter-spacing: 0.22em;
  color: var(--cream);
}

.footer__tagline {
  margin-top: 10px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 15px;
  color: var(--gold-light);
}

.footer__nav {
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
}

.footer__nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.8;
}

.footer__nav a:hover {
  opacity: 1;
  color: var(--gold-light);
}

.footer__contact {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer__contact-title {
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 4px;
}

.footer__contact-line {
  font-size: 15px;
  opacity: 0.85;
}

.footer__shop {
  color: var(--gold-light);
  opacity: 1;
}

a.footer__contact-line:hover {
  color: var(--gold-light);
  opacity: 1;
}

.footer__bottom {
  border-top: 1px solid rgba(250, 243, 234, 0.12);
  padding-block: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  letter-spacing: 0.01em;
  opacity: 0.6;
}

.footer__legal {
  line-height: 1.7;
}
</style>
