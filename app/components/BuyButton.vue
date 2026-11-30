<script setup lang="ts">
import { LINE_URL, SHOP_URL } from '~/data/site'

const props = withDefaults(
  defineProps<{
    channel?: 'shopee' | 'line'
    href?: string
    variant?: 'solid' | 'outline'
    label?: string
  }>(),
  { channel: 'shopee', variant: 'solid' }
)

const link = computed(() => props.href ?? (props.channel === 'line' ? LINE_URL : SHOP_URL))
const text = computed(() => props.label ?? (props.channel === 'line' ? 'สั่งซื้อทาง LINE' : 'ซื้อที่ Shopee'))
</script>

<template>
  <a
    :href="link"
    target="_blank"
    rel="noopener"
    lang="th"
    class="btn"
    :class="variant === 'solid' ? 'btn-solid' : 'btn-outline'"
  >
    <svg v-if="channel === 'line'" class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
      <path d="M21 11.2c0 4.3-4 7.8-9 7.8-.9 0-1.8-.1-2.6-.3L5 21l.9-3.4C4.1 16.2 3 13.8 3 11.2 3 6.9 7 3.5 12 3.5s9 3.4 9 7.7Z" />
      <path d="M8 13.5v-4M11 13.5v-4M11 9.5l3 4v-4M17.5 9.5H16v4h1.5M16 11.5h1.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <svg v-else class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
      <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" stroke-linecap="round" />
    </svg>
    {{ text }}
    <span class="sr-only">(เปิดในแท็บใหม่)</span>
  </a>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
