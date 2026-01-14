import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: '/images/maggam-work.png',
    alt: 'Maggam Work Bridal Blouse',
    category: 'Bridal',
    span: 'md:row-span-2'
  },
  {
    src: '/images/traditional-saree.png',
    alt: 'Kanjeevaram Silk Detail',
    category: 'Traditional',
    span: 'md:row-span-2'
  },
  {
    src: '/images/south-indian-bride.png',
    alt: 'South Indian Bride',
    category: 'Wedding',
    span: 'md:row-span-2'
  },
  {
    src: '/images/aari-work.png',
    alt: 'Aari Work Texture',
    category: 'Handwork',
    span: ''
  },
  {
    src: '/images/trendy-churidar.png',
    alt: 'Pastel Designer Churidar',
    category: 'Churidar',
    span: '',
    position: 'object-top'
  },
  {
    src: '/images/designer-blouse.png',
    alt: 'Zardozi Embroidery Detail',
    category: 'Embroidery',
    span: '',
    position: 'object-center'
  },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
              Selected Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-sm font-light">
              A curation of our finest tailoring and embroidery assignments.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="text-sm tracking-widest uppercase border-b border-foreground/20 pb-1">
              Scroll to explore
            </span>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[300px] md:auto-rows-[400px]">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={`${image.alt}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              onClick={() => setSelectedImage(index)}
              className={`group relative overflow-hidden bg-secondary cursor-pointer ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${image.position || 'object-center'}`}
              />

              {/* Minimal Overlay - Darkened for text readability */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-1">{image.category}</p>
                <h3 className="text-xl font-serif text-white">{image.alt}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.button
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-foreground hover:opacity-70 transition-opacity z-50"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X className="w-8 h-8" />
            </motion.button>

            <motion.div
              layoutId={`image-${selectedImage}`}
              className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES[selectedImage]?.src}
                alt={GALLERY_IMAGES[selectedImage]?.alt}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
