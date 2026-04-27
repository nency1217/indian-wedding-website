import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Import all photos with Vite static imports
import photoHand from '../photos/Hand.jpg';
import photo93707 from '../photos/1000093707.jpg';
import photo130843 from '../photos/1000130843.jpg';
import photo126944 from '../photos/1000126944.jpg';
import photo116673 from '../photos/1000116673.jpg';
import photo127792 from '../photos/1000127792.jpg';
import photo93396 from '../photos/1000093396.jpg';
import photo151452 from '../photos/1000151452.jpg';
import photo127764 from '../photos/1000127764.jpg';
import photo129013 from '../photos/1000129013.jpg';
import photo93421 from '../photos/1000093421.jpg';
import photo93447 from '../photos/1000093447.jpg';
import photo93499 from '../photos/1000093499.jpg';
import photo98259 from '../photos/1000098259.jpg';
import photo58900 from '../photos/1000158900.jpg';

// Gallery photos
const galleryPhotos = [
  { src: photo129013, alt: 'Engagement celebration', caption: 'Engagement Day' },
  { src: photo127792, alt: 'At the waterfall', caption: 'Adventures Together' },
  { src: photo151452, alt: 'Sunset moment', caption: 'Golden Hour' },
  { src: photo93707, alt: 'Scenic overlook', caption: 'Mountain Views' },
  { src: photo130843, alt: 'Together in the city', caption: 'City Walks' },
  { src: photo116673, alt: 'Candid moment', caption: 'Moments of Joy' },
  { src: photo126944, alt: 'Together', caption: 'Always Together' },
  { src: photo93396, alt: 'Crater Lake', caption: 'Crater Lake' },
  { src: photo127764, alt: 'Waterfall portrait', caption: 'Nature & Love' },
  { src: photoHand, alt: 'Hands together', caption: 'Holding On Forever' },
  { src: photo93421, alt: 'Our Journey', caption: 'Our Journey' },
  { src: photo93447, alt: 'Special Day', caption: 'Special Day' },
  { src: photo93499, alt: 'Celebration', caption: 'Celebration' },
  { src: photo98259, alt: 'Groom', caption: 'Groom' },
  { src: photo58900, alt: 'Together', caption: 'Together' },
];

function Lightbox({ photos, currentIndex, onClose, onPrev, onNext }: {
  photos: typeof galleryPhotos;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-50"
      >
        <X className="w-8 h-8" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors z-50 bg-white/10 hover:bg-white/20 rounded-full p-2"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors z-50 bg-white/10 hover:bg-white/20 rounded-full p-2"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      <div className="max-w-5xl max-h-[85vh] px-4" onClick={(e) => e.stopPropagation()}>
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={photos[currentIndex].src}
          alt={photos[currentIndex].alt}
          className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl mx-auto"
        />
        <p
          className="text-center text-white/80 mt-4 text-lg"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {photos[currentIndex].caption}
        </p>
        <p className="text-center text-white/40 text-sm mt-1">
          {currentIndex + 1} / {photos.length}
        </p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const galleryRef = useRef(null);
  const isGalleryInView = useInView(galleryRef, { once: true, amount: 0.1 });

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const nextPhoto = () => setLightboxIndex((i) => (i + 1) % galleryPhotos.length);
  const prevPhoto = () => setLightboxIndex((i) => (i - 1 + galleryPhotos.length) % galleryPhotos.length);

  return (
    <>
      <section ref={galleryRef} className="relative py-20 px-4 overflow-hidden bg-gradient-to-b from-white via-purple-50/30 to-white">
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Gallery Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl text-gray-800 mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
            >
              Our Moments
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-300"></div>
              <Heart className="w-6 h-6 text-purple-400 fill-purple-200" />
              <div className="h-px w-16 bg-gradient-to-r from-purple-300 to-transparent"></div>
            </div>
            <p
              className="mt-4 text-lg text-gray-500 max-w-xl mx-auto"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              A collection of our favorite memories together
            </p>
          </motion.div>

          {/* Masonry-style Gallery Grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryPhotos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                    <p
                      className="text-white text-lg"
                      style={{ fontFamily: "'Great Vibes', cursive" }}
                    >
                      {photo.caption}
                    </p>
                  </div>
                  {/* Purple corner accent on hover */}
                  <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-purple-500/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    <Heart className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          photos={galleryPhotos}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </>
  );
}
