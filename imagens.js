// As artes abaixo da dobra só entram na fila perto da área visível.
(() => {
  const load = img => {
    img.src = img.dataset.late
    img.removeAttribute('data-late')
  }
  const pending = document.querySelectorAll('img[data-late]')
  if (!('IntersectionObserver' in window)) return pending.forEach(load)
  const watch = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      watch.unobserve(target)
      load(target)
    }
  }, {rootMargin:'180px 0px'})
  pending.forEach(img => watch.observe(img))
})()
