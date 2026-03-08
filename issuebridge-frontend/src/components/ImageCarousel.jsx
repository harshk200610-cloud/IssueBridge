import { useState } from 'react';
import './ImageCarousel.css';

export default function ImageCarousel({ images }) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (!images || images.length === 0) return null;

  const goTo = (idx) => {
    setCurrent((idx + images.length) % images.length);
  };

  return (
    <>
      <div className="carousel">
        <div className="carousel-viewport">
          <img
            src={images[current]}
            alt={`Issue image ${current + 1}`}
            className="carousel-image"
            onClick={() => setLightbox(true)}
          />
          
          {images.length > 1 && (
            <>
              <button className="carousel-arrow carousel-arrow-left" onClick={() => goTo(current - 1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <button className="carousel-arrow carousel-arrow-right" onClick={() => goTo(current + 1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
              <div className="carousel-dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`carousel-dot ${i === current ? 'carousel-dot-active' : ''}`}
                    onClick={() => setCurrent(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(false)}>
          <button className="lightbox-close" onClick={() => setLightbox(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={images[current]} alt={`Image ${current + 1}`} className="lightbox-image" />
            {images.length > 1 && (
              <>
                <button className="lightbox-arrow lightbox-arrow-left" onClick={() => goTo(current - 1)}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button className="lightbox-arrow lightbox-arrow-right" onClick={() => goTo(current + 1)}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
                <div className="lightbox-counter">{current + 1} / {images.length}</div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
