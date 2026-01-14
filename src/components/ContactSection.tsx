import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Shop',
    lines: ['Karpagam main road, Ottakkalmandapam', 'Tamil Nadu 641032'],
    action: 'Get Directions',
    link: 'https://maps.google.com/?q=Sruthi+fashion+designer'
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 93605 92815'],
    action: 'Call Now',
    link: 'tel:+919360592815'
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['contact@sruthidesigners.in'],
    action: 'Send Message',
    link: 'mailto:contact@sruthidesigners.in'
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon - Sat: 10:00 AM - 8:00 PM', 'Sunday: Closed'],
    action: null,
    link: null
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <span className="text-sm font-bold tracking-widest text-accent uppercase mb-4 block">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight mb-6">
                Let's start a conversation.
              </h2>
              <p className="text-muted-foreground text-lg font-light max-w-md">
                Whether you need a custom bridal blouse or a simple alteration, we are here to help you look your best.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {contactInfo.map((item) => (
                <div key={item.title} className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium mb-2">{item.title}</h3>
                    {item.lines.map((line, i) => (
                      <p key={i} className="text-muted-foreground text-sm leading-relaxed">{line}</p>
                    ))}
                  </div>
                  {item.action && (
                    <a href={item.link!} className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors">
                      {item.action} <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-8">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 h-14 text-base bg-[#25D366] hover:bg-[#1dbf57] text-white shadow-none transition-transform hover:scale-105"
              >
                <a href="https://wa.me/919360592815" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="h-[600px] w-full bg-secondary rounded-[2rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1003034.5173379291!2d75.8822313!3d10.8797257!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba845b04a156b23%3A0xd476393fe5f3308d!2sSruthi%20fashion%20designer!5e0!3m2!1sen!2sin!4v1768405886527!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sruthi Designer Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
