import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shirt, Scissors, Crown, Ruler, Sparkles, Layers, Baby, GraduationCap } from 'lucide-react';

const services = [
  {
    icon: Shirt,
    title: 'Blouse Stitching',
    description: 'Custom-fitted blouses with perfect measurements. Traditional and modern designs tailored to match your sarees.',
    price: 'From ₹500',
  },
  {
    icon: Crown,
    title: 'Bridal & Handwork',
    description: 'Exquisite bridal lehengas and heavy aari/zardozi embroidery work to make your special day truly memorable.',
    price: 'Custom Quote',
  },
  {
    icon: Sparkles,
    title: 'Salwar & Kurtis',
    description: 'Elegant churidars, salwar suits, and designer kurtis tailored to your personal style with premium finishing.',
    price: 'From ₹800',
  },
  {
    icon: Layers,
    title: 'Saree Pre-Pleating',
    description: 'Professional saree draping, box folding, and ironing services to make your saree ready-to-wear in just minutes.',
    price: 'From ₹250',
  },
  {
    icon: Baby,
    title: 'Kids Couture',
    description: 'Custom-designed traditional pattu pavadai, frocks, and ethnic wear for children, crafted with comfort and love.',
    price: 'From ₹600',
  },
  {
    icon: GraduationCap,
    title: 'Fashion & Aari Classes',
    description: 'Master the craft. Professional training classes for Aari embroidery, blouse stitching, and advanced tailoring.',
    price: 'Join Now',
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="services" className="py-24 bg-secondary" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-xl mb-16"
        >
          <span className="text-sm font-bold tracking-widest text-accent uppercase block mb-4">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
            Tailoring Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group p-8 bg-background border border-transparent hover:border-border/60 transition-all duration-500 hover:shadow-xl hover:shadow-black/5 relative overflow-hidden rounded-xl"
            >
              {/* Hover Accent Line */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-accent transition-all duration-500 group-hover:h-full" />

              <div className="mb-8 relative">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-500">
                  <service.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-500" strokeWidth={1.5} />
                </div>
              </div>

              <h3 className="text-2xl font-serif text-foreground mb-4 group-hover:translate-x-1 transition-transform duration-500">
                {service.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-8 font-light">
                {service.description}
              </p>

              <div className="flex items-center justify-between border-t border-border/50 pt-6">
                <span className="text-sm font-medium text-foreground/80">{service.price}</span>
                <a
                  href={`https://wa.me/919360592815?text=${encodeURIComponent(`Hi Sruthi Designer, I would like to enquire about ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-accent uppercase tracking-wider font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0 hover:underline cursor-pointer"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
