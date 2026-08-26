// `v-tilt` (optionally `v-tilt="16"` for a stronger throw): a subtle 3D
// pointer-tilt for image frames. Registered universally (like the reveal
// directive) so SSR can resolve it via getSSRProps, while the actual pointer
// tracking only ever runs in the browser.
import type { DirectiveBinding } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const handlers = new WeakMap<HTMLElement, { move: (e: MouseEvent) => void; leave: (e: MouseEvent) => void }>()

  nuxtApp.vueApp.directive('tilt', {
    getSSRProps() {
      return {}
    },
    mounted(el: HTMLElement, binding: DirectiveBinding<number | undefined>) {
      if (!import.meta.client) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const max = typeof binding.value === 'number' ? binding.value : 7

      const move = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
      }

      const leave = () => {
        el.style.transform = ''
      }

      el.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.willChange = 'transform'
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      handlers.set(el, { move, leave })
    },
    unmounted(el: HTMLElement) {
      const h = handlers.get(el)
      if (!h) return
      el.removeEventListener('mousemove', h.move)
      el.removeEventListener('mouseleave', h.leave)
      handlers.delete(el)
    }
  })
})
