import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';
import { useRef } from 'react';

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-foreground"
      ref={ref}
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Darker overlay for better text contrast */}
        <img
          src={heroBg}
          alt="Boutique Collection"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
        />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl space-y-6">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 rounded-full border border-white/30 text-white/90 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm bg-white/5">
              Est. 2014
            </span>
          </motion.div>

          {/* Main Title - Gen Z Staggered Reveal */}
          <div className="overflow-hidden space-y-2">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05, delayChildren: 0.2 }
                }
              }}
              className="flex overflow-hidden"
            >
              {Array.from("Sruthi").map((char, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { y: "110%" },
                    visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
                  }}
                  className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05, delayChildren: 0.5 } // Delayed start for second line
                }
              }}
              className="flex overflow-hidden -mt-2 md:-mt-6"
            >
              {Array.from("Designer").map((char, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { y: "110%" },
                    visible: { y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
                  }}
                  className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white/90 italic font-light tracking-tight leading-none"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-2xl text-white/80 max-w-lg font-light tracking-wide leading-relaxed pt-4"
          >
            Crafting bespoke elegance with precision fit tailoring for the modern silhouette.
          </motion.p>

          {/* CTA Buttons - Interactive & Glassy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col sm:flex-row gap-5 pt-8"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white text-black hover:bg-white/90 px-10 h-14 text-base font-medium transition-all shadow-xl shadow-white/10"
              >
                <a href="#contact" className="flex items-center gap-2">
                  Start Journey <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white h-14 px-8 text-base font-medium backdrop-blur-md transition-all"
              >
                <a href="#gallery">View Collection</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ height: [0, 40, 0], y: [0, 0, 40] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] bg-white/50"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
