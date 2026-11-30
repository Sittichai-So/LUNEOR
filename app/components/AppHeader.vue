<script setup lang="ts">
import { LINE_NAME, LINE_URL, PHONE, PHONE_HREF } from '~/data/site'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

const isHome = computed(() => route.path === '/')
const isSolid = computed(() => scrolled.value || !isHome.value)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu()
}

watch(menuOpen, (open) => {
  if (import.meta.client) document.documentElement.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})

watch(() => route.fullPath, closeMenu)

const links = [
  { to: '/#collection', label: 'Collection', lang: undefined },
  { to: '/#philosophy', label: 'Philosophy', lang: undefined },
  { to: '/#order', label: 'ราคา & สั่งซื้อ', lang: 'th' },
  { to: '/#contact', label: 'ติดต่อเรา', lang: 'th' }
]
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': isSolid, 'is-menu': menuOpen }">
    <div class="header__bar container">
      <NuxtLink to="/" class="header__brand" @click="closeMenu">
        <img src="~/assets/images/crop/icon-alpha.png" alt="" class="header__mark" />
        <span class="header__word">LUNEOR</span>
      </NuxtLink>

      <nav class="header__nav" aria-label="Main">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" :lang="link.lang" class="header__link">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <BuyButton variant="outline" class="header__cta" />

      <button
        class="header__toggle"
        :class="{ 'is-open': menuOpen }"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
      </button>
    </div>

    <div id="mobile-menu" class="header__overlay" :class="{ 'is-open': menuOpen }" :inert="!menuOpen">
      <nav class="header__overlay-nav container" aria-label="Mobile">
        <NuxtLink
          v-for="(link, i) in links"
          :key="link.to"
          :to="link.to"
          :lang="link.lang"
          class="header__overlay-link"
          :style="{ transitionDelay: menuOpen ? `${120 + i * 70}ms` : '0ms' }"
          @click="closeMenu"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="header__overlay-foot container">
        <BuyButton class="header__overlay-buy" />
        <div class="header__overlay-contacts" lang="th">
          <a :href="LINE_URL" target="_blank" rel="noopener" class="header__overlay-phone">Line: {{ LINE_NAME }}</a>
          <span class="header__overlay-sep" aria-hidden="true" />
          <a :href="PHONE_HREF" class="header__overlay-phone">โทร. {{ PHONE }}</a>
        </div>
      </div>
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
  background: rgba(250, 243, 234, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--ink);
  box-shadow: 0 1px 0 rgba(171, 133, 71, 0.22);
}

.header.is-menu {
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
  color: var(--cream);
}

.header__bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 40px;
  height: var(--header-h);
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  min-height: 44px;
}

.header__mark {
  width: 28px;
  height: auto;
}

.header__word {
  font-family: var(--font-display);
  font-size: 22px;
  letter-spacing: 0.24em;
  font-weight: 500;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 40px;
}

.header__link {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  position: relative;
  padding-block: 12px;
  white-space: nowrap;
}

.header__link:lang(th) {
  font-size: 14px;
  letter-spacing: 0.04em;
}

.header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 8px;
  height: 1px;
  background: currentColor;
  transition: right 0.4s var(--ease);
}

.header__link:hover::after {
  right: 0;
}

.header__cta {
  border-color: currentColor;
  color: inherit;
  min-height: 44px;
  padding: 10px 22px;
}

.header__cta:hover {
  border-color: var(--gold);
}

.header__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 7px;
  width: 44px;
  height: 44px;
  margin-right: -8px;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 0;
}

.header__toggle span {
  display: block;
  width: 26px;
  height: 1px;
  background: currentColor;
  transition: transform 0.45s var(--ease);
}

.header__toggle.is-open span:first-child {
  transform: translateY(4px) rotate(45deg);
}

.header__toggle.is-open span:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

.header__overlay {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: calc(var(--header-h) + 6vh);
  padding-bottom: calc(32px + env(safe-area-inset-bottom));
  background: var(--black);
  color: var(--cream);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.5s var(--ease), visibility 0s linear 0.5s;
}

.header__overlay.is-open {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.5s var(--ease);
}

.header__overlay-nav {
  display: flex;
  flex-direction: column;
}

.header__overlay-link {
  padding-block: 14px;
  font-family: var(--font-display);
  font-size: clamp(36px, 10vw, 48px);
  font-weight: 400;
  line-height: 1.15;
  border-bottom: 1px solid rgba(217, 189, 139, 0.16);
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.6s var(--ease), transform 0.6s var(--ease), color 0.3s var(--ease);
}

.header__overlay-link:lang(th) {
  font-family: 'Noto Serif Thai', var(--font-display);
  font-size: clamp(28px, 8vw, 38px);
}

.header__overlay-link:hover {
  color: var(--gold-light);
}

.is-open .header__overlay-link {
  opacity: 1;
  transform: none;
}

.header__overlay-foot {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.header__overlay-buy {
  width: 100%;
}

.header__overlay-contacts {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.header__overlay-sep {
  width: 1px;
  height: 14px;
  background: rgba(217, 189, 139, 0.35);
}

.header__overlay-phone {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 15px;
  color: rgba(250, 243, 234, 0.75);
}

@media (min-width: 1025px) {
  .header__overlay {
    display: none;
  }
}

@media (max-width: 1024px) {
  .header__nav,
  .header__cta {
    display: none;
  }

  .header__toggle {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .header__overlay,
  .header__overlay-link {
    transition: none;
  }
}
</style>
