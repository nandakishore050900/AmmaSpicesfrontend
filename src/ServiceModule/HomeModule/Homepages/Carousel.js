



import React, { useEffect, useRef, useState } from "react";
import "./Carousel.css";

/**
 * Carousel component props:
 * - slides: array of { id, type: 'image'|'video', src, poster?, alt?, title?, caption? }
 * - autoplay: boolean (default false)
 * - autoplayInterval: ms (default 5000)
 */
export default function Carousel({ slides = [], autoplay = false, autoplayInterval = 5000 }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef(null);
  const touchStartX = useRef(null);
  const autoplayRef = useRef();

  useEffect(() => {
    autoplayRef.current = next;
  });

  useEffect(() => {
    if (!autoplay) return;
    const tick = () => {
      if (!isPaused) autoplayRef.current();
    };
    const id = setInterval(tick, autoplayInterval);
    return () => clearInterval(id);
  }, [autoplay, autoplayInterval, isPaused]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function prev() {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }
  function next() {
    setIndex((i) => (i + 1) % slides.length);
  }
  function goTo(i) {
    setIndex(i);
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }
  function handleTouchMove(e) {
    if (!touchStartX.current) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    if (dx > 50) {
      prev();
      touchStartX.current = null;
    } else if (dx < -50) {
      next();
      touchStartX.current = null;
    }
  }
  function handleMouseEnter() {
    setIsPaused(true);
  }
  function handleMouseLeave() {
    setIsPaused(false);
  }

  if (!slides || slides.length === 0) return null;

  return (
    <div
      className="carousel"
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      aria-roledescription="carousel"
    >
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={s.id || i}
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {/* IMAGE SLIDE */}
            {s.type === "image" && (
              <img
                className="carousel-media"
                src={s.src}
                alt={s.alt || s.title || `Slide ${i + 1}`}
                loading="lazy"
              />
            )}

            {/* VIDEO SLIDE — AUTOPLAY, LOOP, MUTE, NO CONTROLS */}
            {s.type === "video" && (
              <video
                className="carousel-media"
                src={s.src}
                autoPlay
                loop
                muted
                playsInline
              />
            )}

            {/* caption / title */}
            {(s.title || s.caption) && (
              <div className="carousel-caption">
                {s.title && <h3 className="carousel-title">{s.title}</h3>}
                {s.caption && <p className="carousel-desc">{s.caption}</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Controls */}
      <button className="carousel-btn prev" onClick={prev} aria-label="Previous slide">
        ‹
      </button>
      <button className="carousel-btn next" onClick={next} aria-label="Next slide">
        ›
      </button>

      {/* Indicators */}
      <div className="carousel-indicators" role="tablist" aria-label="Slide indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`indicator ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}
