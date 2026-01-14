import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';
import { Award, Clock, Wallet, CheckCircle, Sparkles, Heart } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: '10+ Years Experience',
    description: 'A decade of expertise refined to perfection.',
  },
  {
    icon: CheckCircle,
    title: 'Perfect Fit',
    description: 'Guaranteed satisfaction with every stitch.',
  },
  {
    icon: Wallet,
    title: 'Fair Pricing',
    description: 'Premium quality at honest prices.',
  },
  {
    icon: Clock,
    title: 'On-Time',
    description: 'We value your time, delivering as promised.',
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" as const } }
  };

  return (
    <section id="why-us" className="py-32 bg-background relative overflow-hidden" ref={ref}>
      {/* Background Noise Texture for Modern Feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-multiply"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <span className="text-sm font-bold tracking-widest text-accent uppercase mb-4 block">Why Choose Sruthi Designer</span>
          <h2 className="text-5xl md:text-6xl font-serif text-foreground leading-tight mb-6">
            Crafted for <span className="italic font-light text-foreground/80">Elegance</span>.
          </h2>
          <p className="text-lg text-muted-foreground font-light">
            Where tradition meets modern precision. Experience the difference of bespoke tailoring.
          </p>
        </motion.div>

        {/* Modern Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]"
        >
          {/* Main Stat Card - Large */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 md:col-span-2 md:row-span-2 bg-foreground text-background p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:scale-150" />

            <div>
              <Award className="w-12 h-12 text-accent mb-6" />
              <h3 className="text-3xl font-serif mb-2">10+ Years</h3>
              <p className="text-white/60 font-light">Of weaving dreams into reality.</p>
            </div>

            <div className="mt-12">
              <p className="text-lg text-white/80 leading-relaxed max-w-sm">
                "Our journey started with a simple passion for perfect fits. A decade later, we are Coimbatore's most trusted name for bridal & bespoke wear."
              </p>
            </div>
          </motion.div>

          {/* Secondary Card - Top Right */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 md:col-span-2 bg-secondary p-8 rounded-3xl flex items-center justify-between hover:shadow-lg transition-shadow duration-300"
          >
            <div className="max-w-[60%]">
              <h3 className="text-2xl font-serif mb-2 text-foreground">Perfect Fit Guarantee</h3>
              <p className="text-muted-foreground text-sm">We don't just stitch; we sculpt. Your satisfaction is our priority.</p>
            </div>
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-accent" />
            </div>
          </motion.div>

          {/* Small Card 1 - Bottom Center */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 bg-accent/10 p-8 rounded-3xl flex flex-col justify-center items-center text-center hover:bg-accent/20 transition-colors duration-300"
          >
            <Clock className="w-8 h-8 text-accent mb-4" />
            <h4 className="font-bold text-foreground text-lg mb-1">On-Time</h4>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Delivery</p>
          </motion.div>

          {/* Small Card 2 - Bottom Right */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 bg-[#F5F5F0] dark:bg-white/5 p-8 rounded-3xl flex flex-col justify-center items-center text-center hover:scale-[1.02] transition-transform duration-300"
          >
            <Sparkles className="w-8 h-8 text-foreground mb-4" />
            <h4 className="font-bold text-foreground text-lg mb-1">5k+</h4>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Happy Clients</p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
