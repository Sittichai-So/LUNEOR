<script setup lang="ts">
const year = new Date().getFullYear()

const links = [
  { to: '/#collection', label: 'Collection' },
  { to: '/#philosophy', label: 'Philosophy' },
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
        <a href="tel:0803329728" class="footer__contact-line">โทร. 080-332-9728</a>
        <span class="footer__contact-line">Line OA: LUNEOR SHOP</span>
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
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 4px;
}

.footer__contact-line {
  font-size: 13px;
  opacity: 0.85;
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
  font-size: 11.5px;
  letter-spacing: 0.02em;
  opacity: 0.55;
}

.footer__legal {
  line-height: 1.7;
}
</style>
