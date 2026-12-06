import { useEffect, useRef, useState } from 'react'
import { GUIDE_VIDEO, GUIDE_SLIDES } from '../data/teenGuide.js'

const SEEN_KEY = 'teenGuideSeen'

function TeenGuideModal() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const closeRef = useRef(null)

  // Show once per visit, after the loading screen clears.
  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem(SEEN_KEY) === '1' } catch { /* private mode */ }
    const t = seen ? null : setTimeout(() => setOpen(true), 1900)
    const reopen = () => setOpen(true)
    window.addEventListener('open-teen-guide', reopen)
    return () => {
      if (t) clearTimeout(t)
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
    setPlaying(false)
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* private mode */ }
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

        <div className="tg-video">
          {playing ? (
            <iframe
              src={GUIDE_VIDEO.embed}
              title={GUIDE_VIDEO.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" className="tg-play" onClick={() => setPlaying(true)}>
              <span className="tg-play-icon" aria-hidden="true">&#9654;</span>
              <span className="mono">Play the video</span>
            </button>
          )}
        </div>

        <div className="tg-actions">
          <a className="tg-download" href={GUIDE_SLIDES.pdf} download>
            Download the slides (PDF)
          </a>
          <a className="tg-alt mono" href={GUIDE_SLIDES.pptx} download>
            PowerPoint version
          </a>
        </div>
      </div>
    </div>
  )
}

export default TeenGuideModal
