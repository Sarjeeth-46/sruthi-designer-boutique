import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Ramesh',
    location: 'Chennai',
    text: 'Sruthi Designer made my wedding blouse exactly as I dreamed. The fitting was perfect and the aari work was stunning.',
    rating: 5,
  },
  {
    name: 'Lakshmi Venkat',
    location: 'Coimbatore',
    text: 'I have been getting my clothes stitched here for 5 years. The quality and attention to detail never disappoints.',
    rating: 5,
  },
  {
    name: 'Meera Suresh',
    location: 'Madurai',
    text: 'Best tailor shop for churidars! They understand exactly what I want. Fair pricing and always on time delivery.',
    rating: 5,
  },
  {
    name: 'Anitha Kumar',
    location: 'Salem',
    text: 'Got my daughter\'s puberty function dress stitched here. Beautiful work! The whole family was impressed.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          <div className="mb-12">
            <Quote className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
          </div>

          <div className="min-h-[300px] flex flex-col justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <h3 className="text-2xl md:text-5xl font-serif leading-tight mb-10 text-primary-foreground font-light max-w-3xl">
                  "{testimonials[current].text}"
                </h3>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-1 mb-2">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-light text-gold-light" />
                    ))}
                  </div>
                  <span className="text-lg font-medium tracking-wide">{testimonials[current].name}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">{testimonials[current].location}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-16 justify-center">
            <button onClick={prev} className="p-4 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all group">
              <ChevronLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            <button onClick={next} className="p-4 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all group">
              <ChevronRight className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
