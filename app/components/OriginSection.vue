<template>
  <section id="story" class="origin">
    <div class="container origin__inner">
      <p class="kicker origin__kicker" v-reveal>The Name</p>
      <h2 class="origin__title" v-reveal>Where "LUNEOR" Comes From</h2>

      <div class="origin__equation" v-reveal>
        <div class="origin__term">
          <span class="origin__word">LUNE</span>
          <span class="origin__lang">French for “moon”</span>
          <p class="origin__desc" lang="th">สื่อถึงความสงบ ความละมุน และบรรยากาศอันมีเสน่ห์ในช่วงเวลาของการเดินทาง</p>
        </div>

        <span class="origin__divider" aria-hidden="true" />

        <div class="origin__term">
          <span class="origin__word origin__word--gold">OR</span>
          <span class="origin__lang">French for “gold”</span>
          <p class="origin__desc" lang="th">ตัวแทนของคุณค่า ความประณีต และความหรูหรา</p>
        </div>
      </div>

      <p class="origin__result" v-reveal>"Golden Moon"</p>
      <p class="origin__result-th" lang="th" v-reveal>ดวงจันทร์สีทอง</p>

      <p class="origin__story" lang="th" v-reveal>
        แนวคิดนี้สะท้อนตัวตนของแบรนด์ที่ต้องการนำเสนอกลิ่นหอมที่สร้างบรรยากาศและความรู้สึก
        ให้กับทุกการเดินทาง ไม่ใช่เพียงการทำให้ภายในรถมีกลิ่นหอม แต่ต้องการให้ทุกครั้งที่เปิดประตูและออกเดินทาง
        กลายเป็นช่วงเวลาที่มีเอกลักษณ์ของตัวเอง
      </p>
      <p class="origin__story" lang="th" v-reveal>
        LUNEOR จึงไม่ได้หมายถึง "น้ำหอมรถยนต์" โดยตรง แต่เป็นชื่อที่สื่อถึงความหอม ความสงบ
        ความหรูหรา และช่วงเวลาที่น่าจดจำบนท้องถนน
      </p>

      <div class="origin__tagline" v-reveal>
        <p class="origin__tagline-en">LUNEOR — Scent Your Journey</p>
        <p class="origin__tagline-th" lang="th">เติมกลิ่นให้ทุกการเดินทาง มีความหมายมากกว่าจุดหมาย</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.origin {
  background: var(--black);
  padding-block: clamp(88px, 12vw, 160px);
}

.origin__inner {
  max-width: 760px;
  margin-inline: auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.origin__kicker {
  color: var(--gold-light);
  margin-bottom: 14px;
}

.origin__title {
  color: var(--cream);
  font-size: clamp(28px, 4.2vw, 42px);
  margin-bottom: clamp(48px, 7vw, 72px);
}

.origin__equation {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  align-items: stretch;
  gap: clamp(28px, 5vw, 64px);
  width: 100%;
  margin-bottom: clamp(44px, 6vw, 64px);
}

.origin__term {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.origin__divider {
  background: linear-gradient(transparent, rgba(217, 189, 139, 0.4), transparent);
}

.origin__word {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(52px, 8vw, 88px);
  letter-spacing: 0.08em;
  color: var(--cream);
  line-height: 1;
}

.origin__word--gold {
  color: var(--gold-light);
}

.origin__lang {
  margin-top: 14px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 17px;
  color: var(--gold-light);
}

.origin__desc {
  margin-top: 14px;
  font-size: 15px;
  color: rgba(250, 243, 234, 0.75);
}

.origin__result {
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(24px, 3.4vw, 32px);
  color: var(--gold-light);
}

.origin__result-th {
  margin-top: 6px;
  font-size: 14px;
  color: rgba(250, 243, 234, 0.6);
  margin-bottom: clamp(40px, 6vw, 60px);
}

.origin__story {
  max-width: 56ch;
  font-size: 15.5px;
  line-height: 1.9;
  color: rgba(250, 243, 234, 0.75);
  margin-bottom: 18px;
}

.origin__tagline {
  margin-top: clamp(32px, 5vw, 48px);
  padding-top: clamp(28px, 4vw, 40px);
  border-top: 1px solid rgba(250, 243, 234, 0.15);
}

.origin__tagline-en {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 20px;
  color: var(--cream);
}

.origin__tagline-th {
  margin-top: 8px;
  font-size: 15px;
  color: rgba(250, 243, 234, 0.75);
}

@media (max-width: 560px) {
  .origin__equation {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .origin__divider {
    width: 48px;
    height: 1px;
    justify-self: center;
    background: rgba(217, 189, 139, 0.4);
  }
}
</style>
