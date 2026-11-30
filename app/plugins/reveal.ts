export default defineNuxtPlugin((nuxtApp) => {
  const supported = import.meta.client && 'IntersectionObserver' in window

  // Tell the failsafe in <head> (nuxt.config) that reveal is running, so it keeps content hidden-until-scrolled.
  if (import.meta.client) document.documentElement.setAttribute('data-reveal-ready', '')

  const observer = supported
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
      return { 'data-reveal': '' }
    },
    mounted(el: HTMLElement) {
      el.setAttribute('data-reveal', '')
      if (observer) observer.observe(el)
      else el.classList.add('is-visible') // old browser: just show it
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    }
  })
})
