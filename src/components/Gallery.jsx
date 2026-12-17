import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/hotelData';

export default function Gallery({ onLightboxToggle }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);
  const prefersReduced = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    if (onLightboxToggle) onLightboxToggle(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    if (onLightboxToggle) onLightboxToggle(false);
  }, [onLightboxToggle]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (
      touchStartX.current === null ||
      !e.changedTouches ||
      e.changedTouches.length === 0
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) showNext();
      else showPrev();
    }
  };

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal py-14 sm:py-22 lg:py-32"
    >
      <div className="editorial-container space-y-7 sm:space-y-12">
        {/* Header & Single-Row Swipeable Category Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 sm:gap-6 pb-5 sm:pb-8 border-b border-antique-bronze/25">
          <div className="max-w-xl space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
                Photographic Gallery
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-deep-charcoal font-medium">
              Life Inside Golden Walls.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 sm:pb-0 shrink-0"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative shrink-0 px-3.5 py-2 text-[11px] uppercase tracking-[0.13em] transition-colors duration-200 cursor-pointer border whitespace-nowrap ${
                    isSelected
                      ? 'text-warm-ivory border-deep-charcoal'
                      : 'bg-transparent text-deep-charcoal/80 border-antique-bronze/30 hover:border-deep-charcoal'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeGalleryTab'}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-deep-charcoal"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Art Matted Asymmetric Masonry Grid */}
        <motion.div
          layout={!prefersReduced}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 sm:gap-6 items-start"
        >
          {filteredItems.map((item, idx) => {
            const dynamicSpan =
              selectedCategory === 'All'
                ? item.spanClass
                : filteredItems.length === 1
                ? 'md:col-span-10 md:col-start-2'
                : filteredItems.length === 2
                ? 'md:col-span-6'
                : 'md:col-span-4';

            return (
              <motion.figure
                key={item.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`${dynamicSpan} min-w-0 group`}
              >
                <div className="gallery-mat">
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    aria-label={`View full size photo: ${item.title}`}
                    className="relative w-full text-left overflow-hidden bg-muted-beige/30 border border-antique-bronze/15 block cursor-pointer photo-zoom-frame"
                  >
                    <img
                      src={item.src}
                      alt={`${item.title} — ${item.caption}`}
                      loading="lazy"
                      className={`w-full ${item.aspectClass || 'aspect-[4/3]'} object-cover`}
                    />

                    {/* Always-visible expand indicator on touch/mobile; rich hover scrim on desktop */}
                    <span
                      aria-hidden="true"
                      className="lg:hidden absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-deep-charcoal/85 text-sandstone border border-sandstone/40"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>

                    <div
                      aria-hidden="true"
                      className="
                        hidden lg:flex absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/15 to-transparent
                        opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300
                        flex-col justify-between p-5
                      "
                    >
                      <div className="flex justify-end">
                        <span className="inline-flex items-center justify-center w-9 h-9 bg-deep-charcoal/85 text-sandstone border border-sandstone/30">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-sandstone font-semibold">
                          {item.category}
                        </p>
                        <p className="font-display text-2xl text-warm-ivory mt-0.5">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
                  <span className="font-display text-lg text-deep-charcoal font-medium leading-tight">
                    {item.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-antique-bronze shrink-0">
                    {item.category}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>

      {/* Full-Screen Lightbox with Thumbnail Strip */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 bg-charcoal-deep/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activePhoto.title}`}
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-warm-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs uppercase tracking-[0.2em] text-sandstone">
                {lightboxIndex + 1} / {filteredItems.length} · {activePhoto.category}
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-11 h-11 border border-sandstone/35 text-warm-ivory hover:bg-sandstone hover:text-deep-charcoal transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Image & Navigation (supports mobile horizontal swipe) */}
            <div
              className="relative flex-1 flex items-center justify-center my-3 sm:my-4 min-h-0 touch-pan-y"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-sandstone/35 bg-deep-charcoal/80 text-warm-ivory hover:bg-sandstone hover:text-deep-charcoal transition-colors mr-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={`${activePhoto.title} — ${activePhoto.caption}`}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="max-h-[60vh] sm:max-h-[66vh] max-w-full w-auto h-auto object-contain border border-sandstone/25"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-sandstone/35 bg-deep-charcoal/80 text-warm-ivory hover:bg-sandstone hover:text-deep-charcoal transition-colors ml-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption, Thumbnails & Mobile Prev/Next */}
            <div
              className="space-y-3 border-t border-sandstone/20 pt-3.5 text-warm-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-3xl text-warm-ivory font-medium">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-beige/85 mt-0.5">
                    {activePhoto.caption}
                  </p>
                </div>

                {/* Quick Thumbnail Strip */}
                {filteredItems.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                    {filteredItems.map((thumb, tIdx) => (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setLightboxIndex(tIdx)}
                        aria-label={`Jump to ${thumb.title}`}
                        className={`shrink-0 w-12 h-9 overflow-hidden border transition-opacity cursor-pointer ${
                          tIdx === lightboxIndex
                            ? 'border-sandstone opacity-100'
                            : 'border-warm-ivory/20 opacity-50 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={thumb.src}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-sandstone/40 py-3 text-xs uppercase tracking-[0.16em]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-sandstone/40 py-3 text-xs uppercase tracking-[0.16em]"
                >
                  Next
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
