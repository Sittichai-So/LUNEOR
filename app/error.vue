<script setup lang="ts">
const props = defineProps<{
  error: { statusCode?: number; statusMessage?: string }
}>()

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => (is404.value ? 'Page Not Found — LUNEOR' : 'Something Went Wrong — LUNEOR'),
  description: 'The page you are looking for could not be found.',
  robots: 'noindex, follow'
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <img src="~/assets/images/crop/hero-bg.jpg" alt="" class="error-page__bg" />
    <div class="error-page__vignette" />

    <div class="error-page__content container">
      <img src="~/assets/images/crop/icon-alpha.png" alt="" class="error-page__mark" />

      <p class="error-page__code">{{ error?.statusCode ?? 404 }}</p>
      <h1 class="error-page__title">
        {{ is404 ? 'This Scent Has Drifted Away' : 'Something Went Wrong' }}
      </h1>
      <p class="error-page__text">
        {{
          is404
            ? "We couldn't find the page you were looking for. It may have moved, or never existed."
            : 'An unexpected error occurred. Please try again in a moment.'
        }}
      </p>
      <p class="error-page__text-th" lang="th">
        ขออภัย ไม่พบหน้าที่คุณต้องการ กรุณากลับไปยังหน้าแรก
      </p>

      <div class="error-page__actions">
        <button type="button" class="btn btn-solid" @click="goHome">Back to Home</button>
        <NuxtLink to="/#collection" class="btn btn-outline error-page__ghost">View the Collection</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--black);
}

.error-page__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  opacity: 0.6;
}

.error-page__vignette {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: radial-gradient(circle at center, rgba(12, 10, 8, 0.35), rgba(12, 10, 8, 0.94) 78%);
}

.error-page__content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: var(--cream);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-block: 48px;
}

.error-page__mark {
  width: 56px;
  margin-bottom: 28px;
  opacity: 0.9;
}

.error-page__code {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 15px;
  letter-spacing: 0.3em;
  color: var(--gold-light);
  margin-bottom: 10px;
}

.error-page__title {
  font-size: clamp(28px, 5vw, 44px);
  max-width: 16ch;
  margin-bottom: 18px;
}

.error-page__text {
  max-width: 46ch;
  color: rgba(250, 243, 234, 0.75);
  font-size: 15px;
  line-height: 1.7;
}

.error-page__text-th {
  max-width: 42ch;
  color: rgba(250, 243, 234, 0.55);
  font-size: 13.5px;
  line-height: 1.7;
  margin-top: 6px;
}

.error-page__actions {
  margin-top: 40px;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.error-page__ghost {
  border-color: rgba(250, 243, 234, 0.55);
}

.error-page__ghost:hover {
  background: var(--cream);
  border-color: var(--cream);
  color: var(--ink);
}
</style>
