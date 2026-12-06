import { useState } from 'react'
import { GUIDE_VIDEO, guideSlides } from '../data/teenGuide.js'

const pad = (n) => String(n).padStart(2, '0')

function Slide({ slide }) {
  if (slide.kind === 'title') {
    return (
      <div className="gs gs-title">
        <div className="gs-eyebrow mono">{slide.eyebrow}</div>
        <h3 className="serif">{slide.title}</h3>
        <dl className="gs-meta">
          {slide.meta.map(([k, v]) => (
            <div key={k}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  if (slide.kind === 'quote') {
    return (
      <div className="gs gs-quote">
        <div className="gs-eyebrow mono">{slide.eyebrow}</div>
        <blockquote className="serif">&ldquo;{slide.quote}&rdquo;</blockquote>
        <div className="gs-by mono">&mdash; {slide.by}</div>
      </div>
    )
  }

  if (slide.kind === 'list') {
    return (
      <div className="gs gs-list">
        <div className="gs-eyebrow mono">{slide.eyebrow}</div>
        <h3 className="serif">{slide.title}</h3>
        <ol>
          {slide.items.map((item, i) => (
            <li key={item}>
              <span className="mono">{pad(i + 1)}</span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    )
  }

  if (slide.kind === 'account') {
    return (
      <div className="gs gs-account">
        <div className="gs-eyebrow mono">Account {slide.num} of 05</div>
        <h3 className="serif">{slide.title}</h3>
        <dl>
          {slide.rows.map(([k, v]) => (
            <div key={k}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  return (
    <div className="gs gs-end">
      <div className="gs-eyebrow mono">{slide.eyebrow}</div>
      <h3 className="serif">{slide.title}</h3>
      {slide.lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <a className="gs-mail mono" href={`mailto:${slide.email}`}>
        {slide.email}
      </a>
    </div>
  )
}

function TeenGuide() {
  const [playing, setPlaying] = useState(false)
  const [index, setIndex] = useState(0)
  const total = guideSlides.length

  const go = (next) => setIndex((next + total) % total)

  function onKey(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index - 1)
    }
  }

  return (
    <section id="guide" className="guide">
      <div className="guide-head">
        <div className="num mono">FEATURED &middot; PARENT GUIDE</div>
        <h2 className="serif">
          Opening teen <em>investment</em> accounts.
        </h2>
        <p className="intro">
          Watch the club&rsquo;s short video, then flip through Mr. T&rsquo;s guide to the five
          kinds of accounts teens can open.
        </p>
      </div>

      <div className="guide-grid">
        <div className="guide-block">
          <div className="guide-label mono">Video</div>
          <div className="film-frame guide-video">
            {playing ? (
              <iframe
                src={GUIDE_VIDEO.embed}
                title={GUIDE_VIDEO.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <button type="button" className="guide-play" onClick={() => setPlaying(true)}>
                <span className="guide-play-icon" aria-hidden="true">
                  &#9654;
                </span>
                <span className="serif guide-play-title">Opening Teen Investment Accounts</span>
                <span className="mono guide-play-sub">Play the video</span>
              </button>
            )}
          </div>
        </div>

        <div className="guide-block">
          <div className="guide-label mono">
            Slides <span>{pad(index + 1)} / {pad(total)}</span>
          </div>
          <div
            className="guide-deck"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Parent guide slides. Use the arrow keys to move between slides."
            onKeyDown={onKey}
          >
            <div className="guide-slide" aria-live="polite">
              <Slide slide={guideSlides[index]} />
            </div>
          </div>
          <div className="guide-controls">
            <button type="button" className="guide-arrow" onClick={() => go(index - 1)} aria-label="Previous slide">
              &larr;
            </button>
            <div className="guide-dots">
              {guideSlides.map((s, i) => (
                <button
                  type="button"
                  key={i}
                  className={i === index ? 'is-active' : ''}
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" className="guide-arrow" onClick={() => go(index + 1)} aria-label="Next slide">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TeenGuide
