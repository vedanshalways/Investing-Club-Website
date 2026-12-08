import { useEffect, useRef, useState } from 'react'
import { GUIDE_VIDEO, GUIDE_SLIDES } from '../data/teenGuide.js'

// Drive's embedded player crops the video and lays a black bar over it at
// every size, so the pop-up shows a clean poster that opens the whole video
// in Drive's own player in a new tab.
function TeenGuideModal() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)

  // Show on every page load, right after the loading screen clears.
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 1700)
    const reopen = () => setOpen(true)
    window.addEventListener('open-teen-guide', reopen)
    return () => {
      clearTimeout(t)
      window.removeEventListener('open-teen-guide', reopen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  function close() {
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="tg-backdrop" onClick={close}>
      <div
        className="tg-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tg-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="tg-close" onClick={close} aria-label="Close">
          &times;
        </button>

        <div className="tg-eyebrow mono">New &middot; Parent guide from Mr. T</div>
        <h2 id="tg-title" className="serif">
          Opening teen <em>investment</em> accounts
        </h2>

        <a
          className="tg-video tg-poster"
          href={GUIDE_VIDEO.watch}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch the video: ${GUIDE_VIDEO.title} (opens in a new tab)`}
        >
          <span className="tg-poster-kicker mono">Eastside Catholic Investing Club</span>
          <span className="tg-poster-title serif">Opening teen investment accounts</span>
          <span className="tg-play-icon" aria-hidden="true">&#9654;</span>
          <span className="tg-poster-cta mono">Watch the video &#8599;</span>
        </a>

        <div className="tg-actions">
          <a className="tg-download" href={GUIDE_SLIDES.pdf} download>
            Download the slides (PDF)
          </a>
          <a className="tg-alt" href={GUIDE_SLIDES.pptx} download>
            Download PowerPoint
          </a>
        </div>
      </div>
    </div>
  )
}

export default TeenGuideModal
