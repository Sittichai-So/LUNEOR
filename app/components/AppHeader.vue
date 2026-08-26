<script setup lang="ts">
const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

// Only the home page opens with a full-bleed dark hero behind the header —
// every other page starts on a light background, so the header should start
// solid there instead of transparent-and-invisible.
const isHome = computed(() => route.path === '/')
const isSolid = computed(() => scrolled.value || menuOpen.value || !isHome.value)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})

watch(() => route.fullPath, closeMenu)

const links = [
  { to: '/#collection', label: 'Collection', lang: undefined },
  { to: '/#philosophy', label: 'Philosophy', lang: undefined },
  { to: '/#contact', label: 'ติดต่อเรา', lang: 'th' }
]
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': isSolid }">
    <div class="header__bar container">
      <NuxtLink to="/" class="header__brand" @click="closeMenu">
        <img src="~/assets/images/crop/icon-alpha.png" alt="" class="header__mark" />
        <span class="header__word">LUNEOR</span>
      </NuxtLink>

      <nav class="header__nav">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" :lang="link.lang" class="header__link">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <NuxtLink to="/#collection" class="btn btn-outline header__cta">Discover</NuxtLink>

      <button
        class="header__toggle"
        :class="{ 'is-open': menuOpen }"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
      </button>
    </div>

    <div class="header__mobile" :class="{ 'is-open': menuOpen }">
      <NuxtLink v-for="link in links" :key="link.to" :to="link.to" :lang="link.lang" @click="closeMenu">
        {{ link.label }}
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset-inline: 0;
  top: 0;
  z-index: 100;
  color: var(--cream);
  transition: background 0.5s var(--ease), box-shadow 0.5s var(--ease), color 0.5s var(--ease);
}

.header.is-scrolled {
  background: rgba(250, 243, 234, 0.92);
  backdrop-filter: blur(10px);
  color: var(--ink);
  box-shadow: 0 1px 0 rgba(42, 34, 28, 0.08);
}

.header__bar {
  display: flex;
  align-items: center;
  gap: 32px;
  padding-block: 20px;
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
}

.header__mark {
  width: 30px;
  height: auto;
  transition: transform 0.5s var(--ease);
}

.header__brand:hover .header__mark {
  transform: rotate(10deg) scale(1.08);
}

.header__word {
  font-family: var(--font-display);
  font-size: 22px;
  letter-spacing: 0.22em;
  font-weight: 500;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 36px;
}

.header__link {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: 0.85;
  position: relative;
  padding-bottom: 4px;
}

.header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transition: right 0.35s var(--ease);
}

.header__link:hover {
  opacity: 1;
}

.header__link:hover::after {
  right: 0;
}

.header__cta {
  border-color: currentColor;
  color: inherit;
  padding: 12px 26px;
}

.is-scrolled .header__cta:hover {
  color: var(--paper);
}

.header__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.header__toggle span {
  display: block;
  height: 1px;
  background: currentColor;
  transition: transform 0.35s var(--ease), opacity 0.35s var(--ease);
}

.header__toggle.is-open span:first-child {
  transform: translateY(3.5px) rotate(45deg);
}

.header__toggle.is-open span:last-child {
  transform: translateY(-3.5px) rotate(-45deg);
}

.header__mobile {
  max-height: 0;
  overflow: hidden;
  background: var(--cream);
  color: var(--ink);
  transition: max-height 0.4s var(--ease);
}

.header__mobile.is-open {
  max-height: 240px;
}

.header__mobile a {
  display: block;
  padding: 16px 32px;
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  border-top: 1px solid rgba(42, 34, 28, 0.08);
}

@media (max-width: 840px) {
  .header__nav,
  .header__cta {
    display: none;
  }

  .header__toggle {
    display: flex;
  }
}
</style>
