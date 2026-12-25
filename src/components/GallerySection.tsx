import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section className="bg-surface py-20 md:py-28" id="gallery">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal">
          <div className="space-y-2">
            <p className="font-label-sm text-secondary uppercase tracking-widest">
              Visual Journal
            </p>
            <h2 className="font-headline-lg text-primary-container">Moments at the Café</h2>
          </div>
          <p className="font-body-sm text-on-surface-variant max-w-md">
            A glimpse into our daily pours, warm pastries, and sunlit corners in Adoni.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View photo: ${photo.caption}`}
              className={`${photo.className} rounded-xl overflow-hidden ambient-shadow bg-surface-container reveal block w-full text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary`}
            >
              <CafeImage
                src={photo.src}
                alt={photo.alt}
                fallbackLabel={photo.caption}
                className={`${photo.imageClassName} object-cover transition-transform duration-500 group-hover:scale-105`}
              />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close photo preview"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-surface/90 text-primary flex items-center justify-center hover:bg-surface transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative bg-surface-container">
              <CafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.caption}
                loading="eager"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-primary flex items-center justify-center hover:bg-surface transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-primary flex items-center justify-center hover:bg-surface transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <p className="font-body-sm text-primary-container">{activePhoto.caption}</p>
              <span className="font-label-sm text-on-surface-variant tabular-nums shrink-0">
                {(selectedIndex ?? 0) + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
