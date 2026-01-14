import { Instagram, Facebook, Phone, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Brand */}
          <div className="max-w-xs">
            <h3 className="font-serif text-3xl font-light mb-6">Sruthi Designer</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Redefining elegance with custom tailoring and precision fit for the modern woman.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/sruthi_aariworks" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/sruthi.aariworks" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-16">
            <div>
              <h4 className="font-serif text-lg mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Us</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 93605 92815</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> contact@sruthidesigners.in</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© 2024 Sruthi Designer. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-gold-light fill-gold-light" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
