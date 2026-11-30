<script setup lang="ts">
import { PHONE, PHONE_HREF, PRODUCT, PROMO, lineMessageUrl } from '~/data/site'

const promoMessage = `สวัสดี LUNEOR สนใจโปรเซ็ต ${PROMO.bottles} ขวด ${PROMO.total} บาท (รวมส่ง)\nกลิ่นที่ต้องการ: `
const singleMessage = 'สวัสดี LUNEOR สนใจสั่งน้ำหอมรถยนต์\nกลิ่นที่ต้องการ: \nจำนวน: '
</script>

<template>
  <section id="order" class="section order" lang="th">
    <div class="container">
      <div class="order__head" v-reveal>
        <p class="kicker eyebrow-line">ราคา &amp; วิธีสั่งซื้อ</p>
        <h2 class="order__title">เลือกช่องทางที่สะดวกสำหรับคุณ</h2>
        <ul class="order__specs">
          <li>ขวดละ {{ PRODUCT.volumeMl }} มล.</li>
          <li>หอมติดทน {{ PRODUCT.lastsWeeks }} สัปดาห์</li>
          <li>แขวนได้ทั้งในรถและในบ้าน</li>
        </ul>
      </div>

      <div class="order__grid">
        <article class="plan plan--featured" v-reveal>
          <p class="plan__badge">โปรโมชั่น · สั่งตรงกับ LUNEOR</p>
          <h3 class="plan__name">เซ็ต {{ PROMO.bottles }} ขวด</h3>

          <div class="plan__price">
            <span class="plan__amount">฿{{ PROMO.total }}</span>
            <span class="plan__unit">รวมค่าส่งแล้ว</span>
          </div>
          <p class="plan__breakdown">
            <s>฿{{ PROMO.fullPrice }}</s> เหลือ ฿{{ PROMO.price }} + ค่าส่ง ฿{{ PROMO.shipping }}
          </p>

          <hr class="plan__rule" />

          <p class="plan__alt">
            หรือสั่งแยกขวดละ <strong>฿{{ PRODUCT.price }}</strong>
            <span>+ ค่าส่ง ฿{{ PRODUCT.shippingPerBottle }} / ขวด</span>
          </p>

          <div class="plan__actions">
            <BuyButton channel="line" :href="lineMessageUrl(promoMessage)" label="สั่งโปร 3 ขวดทาง LINE" />
            <a :href="lineMessageUrl(singleMessage)" target="_blank" rel="noopener" class="btn-link plan__link">สั่งแยกขวดทาง LINE</a>
            <a :href="PHONE_HREF" class="plan__phone">หรือโทร {{ PHONE }}</a>
          </div>
        </article>

        <article class="plan" v-reveal :style="{ transitionDelay: '120ms' }">
          <p class="plan__badge">Marketplace</p>
          <h3 class="plan__name">ซื้อผ่าน Shopee</h3>

          <p class="plan__text">
            ราคาและโปรโมชั่นเป็นไปตามแพลตฟอร์ม Shopee
            เลือกกลิ่นได้ในหน้าสินค้า พร้อมบริการเก็บเงินปลายทาง
          </p>

          <ul class="plan__list">
            <li>โค้ดส่วนลดและโปรตามแคมเปญของ Shopee</li>
            <li>ติดตามพัสดุได้ในแอป</li>
            <li>รับประกันโดย Shopee Guarantee</li>
          </ul>

          <div class="plan__actions">
            <BuyButton variant="outline" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.order {
  background: var(--paper);
}

.order__head {
  max-width: 640px;
  margin: 0 auto clamp(44px, 6vw, 72px);
  text-align: center;
}

.order__title {
  font-size: clamp(28px, 4vw, 42px);
  margin-block: 16px 20px;
}

.order__specs {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 28px;
  color: var(--ink-soft);
  font-size: 15px;
}

.order__specs li {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.order__specs li::before {
  content: '';
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  background: var(--gold);
}

.order__grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: clamp(20px, 3vw, 32px);
  max-width: 980px;
  margin-inline: auto;
  align-items: stretch;
}

.plan {
  display: flex;
  flex-direction: column;
  padding: clamp(32px, 4vw, 48px);
  border: 1px solid rgba(171, 133, 71, 0.28);
  border-radius: var(--radius-lg);
  background: var(--cream);
}

.plan--featured {
  background: var(--black);
  border-color: var(--black);
  color: var(--cream);
}

.plan__badge {
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--gold-dark);
  margin-bottom: 12px;
}

.plan--featured .plan__badge {
  color: var(--gold-light);
}

.plan__name {
  font-size: clamp(26px, 3vw, 32px);
  margin-bottom: 22px;
}

.plan--featured .plan__name {
  color: var(--cream);
}

.plan__price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 14px;
}

.plan__amount {
  font-family: var(--font-display);
  font-size: clamp(56px, 7vw, 76px);
  line-height: 1;
  color: var(--gold-light);
}

.plan__unit {
  font-size: 15px;
  color: rgba(250, 243, 234, 0.8);
}

.plan__breakdown {
  margin-top: 10px;
  font-size: 15px;
  color: rgba(250, 243, 234, 0.7);
}

.plan__breakdown s {
  color: rgba(250, 243, 234, 0.45);
}

.plan__rule {
  width: 100%;
  height: 1px;
  border: 0;
  margin: 26px 0 20px;
  background: rgba(217, 189, 139, 0.22);
}

.plan__alt {
  font-size: 15px;
  color: rgba(250, 243, 234, 0.8);
}

.plan__alt strong {
  font-weight: 500;
  color: var(--cream);
}

.plan__alt span {
  display: block;
  font-size: 14px;
  color: rgba(250, 243, 234, 0.6);
}

.plan__text {
  font-size: 15px;
  color: var(--ink-soft);
}

.plan__list {
  list-style: none;
  margin: 20px 0 0;
  padding: 0;
  font-size: 15px;
  color: var(--ink);
}

.plan__list li {
  padding-block: 10px;
  border-top: 1px solid rgba(171, 133, 71, 0.18);
}

.plan__list li:last-child {
  border-bottom: 1px solid rgba(171, 133, 71, 0.18);
}

.plan__actions {
  margin-top: auto;
  padding-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.plan__actions .btn {
  width: 100%;
}

.plan__link {
  align-self: center;
  margin-top: 6px;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: var(--gold-light);
}

.plan__phone {
  align-self: center;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  color: rgba(250, 243, 234, 0.6);
}

.plan__phone:hover {
  color: var(--cream);
}

@media (max-width: 800px) {
  .order__grid {
    grid-template-columns: 1fr;
  }

  .order__specs {
    flex-direction: column;
    align-items: center;
  }
}
</style>
