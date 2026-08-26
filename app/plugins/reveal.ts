// Lightweight scroll-reveal directive: `v-reveal` fades an element up into
// place the first time it enters the viewport. The directive is registered
// universally (server + client) so SSR knows how to render it, but the
// IntersectionObserver itself is only ever created in the browser.
export default defineNuxtPlugin((nuxtApp) => {
  const observer = import.meta.client
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer!.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
      )
    : null

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      // Render the attribute during SSR too, so the element starts hidden
      // and never flashes visible before the client-side observer attaches.
      return { 'data-reveal': '' }
    },
    mounted(el: HTMLElement) {
      el.setAttribute('data-reveal', '')
      observer?.observe(el)
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    }
  })
})
