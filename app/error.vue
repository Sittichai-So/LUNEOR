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
        <NuxtLink to="/#collection" class="btn-link error-page__link">View the Collection</NuxtLink>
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
  background:
    radial-gradient(ellipse 60% 50% at 50% 45%, rgba(171, 133, 71, 0.14), transparent 70%),
    var(--black);
}

.error-page__content {
  text-align: center;
  color: var(--cream);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-block: 48px;
}

.error-page__mark {
  width: 44px;
  margin-bottom: 32px;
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
  font-weight: 400;
  color: var(--cream);
  font-size: clamp(36px, 6vw, 60px);
  line-height: 1.1;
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
  color: rgba(250, 243, 234, 0.7);
  font-size: 15px;
  margin-top: 8px;
}

.error-page__actions {
  margin-top: 40px;
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  justify-content: center;
}

.error-page__link {
  color: var(--cream);
}

.error-page__link:hover {
  color: var(--gold-light);
}

@media (max-width: 640px) {
  .error-page__actions {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  .error-page__actions .btn {
    width: 100%;
    max-width: 360px;
  }
}
</style>
