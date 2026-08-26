<template>
  <section id="story" class="origin">
    <div class="origin__backdrop" aria-hidden="true">
      <span class="origin__glow" />
    </div>

    <div class="container origin__inner">
      <img src="~/assets/images/crop/icon-alpha.png" alt="" class="origin__mark" v-reveal />

      <p class="kicker origin__kicker" v-reveal>The Name</p>
      <h2 class="origin__title" v-reveal>Where "LUNEOR" Comes From</h2>

      <div class="origin__equation" v-reveal>
        <div class="origin__term">
          <span class="origin__word">LUNE</span>
          <span class="origin__lang">French · Moon</span>
          <p class="origin__desc" lang="th">สื่อถึงความสงบ ความละมุน และบรรยากาศอันมีเสน่ห์ในช่วงเวลาของการเดินทาง</p>
        </div>

        <span class="origin__plus">+</span>

        <div class="origin__term">
          <span class="origin__word origin__word--gold">OR</span>
          <span class="origin__lang">French · Gold</span>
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
  position: relative;
  overflow: hidden;
  background: var(--black);
  padding-block: clamp(80px, 11vw, 140px);
}

.origin__backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.origin__glow {
  width: min(70vw, 720px);
  height: min(70vw, 720px);
  border-radius: 50%;
  background: radial-gradient(circle, var(--gold-dark), transparent 70%);
  filter: blur(80px);
  opacity: 0.3;
}

.origin__inner {
  position: relative;
  z-index: 1;
  max-width: 680px;
  margin-inline: auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.origin__mark {
  width: 40px;
  margin-bottom: 24px;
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
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: clamp(20px, 4vw, 44px);
  margin-bottom: 40px;
}

.origin__term {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 220px;
}

.origin__word {
  font-family: var(--font-display);
  font-size: clamp(38px, 6vw, 56px);
  color: var(--cream);
  line-height: 1;
}

.origin__word--gold {
  color: var(--gold-light);
}

.origin__lang {
  margin-top: 10px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-dark);
}

.origin__desc {
  margin-top: 14px;
  font-size: 13px;
  line-height: 1.75;
  color: rgba(250, 243, 234, 0.6);
}

.origin__plus {
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(28px, 4vw, 40px);
  color: var(--gold-dark);
  padding-top: 8px;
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
  font-size: 14.5px;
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
  font-size: 13.5px;
  color: rgba(250, 243, 234, 0.6);
}

@media (max-width: 560px) {
  .origin__equation {
    flex-direction: column;
    gap: 24px;
  }

  .origin__plus {
    padding-top: 0;
  }
}
</style>
