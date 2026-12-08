const imageDialog = document.querySelector('.image-dialog')
const fullImage = imageDialog.querySelector('img')
const imageCaption = imageDialog.querySelector('.dialog-caption')
const closeImage = imageDialog.querySelector('.close-image')
let imageTrigger

if (typeof imageDialog.showModal === 'function') {
  document.querySelectorAll('.zoomable').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()

      imageTrigger = link
      fullImage.src = link.href
      fullImage.alt = link.querySelector('img').alt
      imageCaption.textContent = link.closest('figure').querySelector('figcaption').textContent
      imageDialog.showModal()
      closeImage.focus()
    })
  })

  closeImage.addEventListener('click', () => imageDialog.close())
  imageDialog.addEventListener('click', (event) => {
    if (event.target === imageDialog) imageDialog.close()
  })
  imageDialog.addEventListener('close', () => imageTrigger?.focus())
}

const demos = Array.from(document.querySelectorAll('.demo'))

demos.forEach((video) => {
  video.addEventListener('play', () => {
    demos.filter((other) => other !== video).forEach((other) => other.pause())
  })

  const source = video.querySelector('source')
  const showMediaLink = () => {
    if (video.parentElement.querySelector('.media-fallback')) return
    const fallback = document.createElement('p')
    const link = document.createElement('a')
    fallback.className = 'media-fallback'
    link.href = source.src
    link.textContent = 'Open the recording directly'
    fallback.append(link)
    video.after(fallback)
  }
  source.addEventListener('error', showMediaLink)
  video.addEventListener('error', showMediaLink)
})

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => !entry.isIntersecting).forEach((entry) => entry.target.pause())
  })
  demos.forEach((video) => observer.observe(video))
}
