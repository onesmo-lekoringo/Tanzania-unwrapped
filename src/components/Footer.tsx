import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, ShieldCheck } from "lucide-react";
const logo = "/logo.png";

const Footer = () => {
  return (
    <footer className="bg-ink text-cream">
      <div className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img src={logo} alt="" className="h-16 w-16 rounded-full" />
              <div>
                <div className="font-display font-bold text-2xl">Tanzania Unwrapped</div>
                <div className="text-xs uppercase tracking-[0.25em] text-cream/70">Where Adventure Has No Limits</div>
              </div>
            </div>
            <p className="text-cream/75 max-w-md text-lg leading-relaxed">
              A locally owned Tanzanian travel company crafting unforgettable safaris,
              mountain climbs and island escapes guided by people who call this land home.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="transition-all duration-300 hover:scale-105 hover:brightness-110">
                <img
                  src="/tato.png"
                  alt="TATO Member"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </div>
              <div className="transition-all duration-300 hover:scale-105 hover:brightness-110">
                <img
                  src="/tripadvisor.png"
                  alt="Tripadvisor Travellers Choice 2024"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </div>
              <div className="transition-all duration-300 hover:scale-105 hover:brightness-110">
                <img
                  src="/ttb.png"
                  alt="Tanzania Tourist Board"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </div>
              <div className="transition-all duration-300 hover:scale-105 hover:brightness-110">
                <img
                  src="/tanapa.png"
                  alt="TANAPA - Tanzania National Parks"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl mb-5">Explore</h3>
            <ul className="space-y-3 text-cream/75">
              <li><Link to="/destinations" className="hover:text-accent transition-colors">Destinations</Link></li>
              <li><Link to="/packages" className="hover:text-accent transition-colors">Packages</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl mb-6">Get in touch</h3>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+255788431732" aria-label="Phone" title="+255 788 431 732" className="h-11 w-11 rounded-full bg-cream/5 hover:bg-accent border border-cream/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <Phone className="h-4 w-4" />
              </a>
              <a href="mailto:info@tanzaniaunwrapped.com" aria-label="Email" title="info@tanzaniaunwrapped.com" className="h-11 w-11 rounded-full bg-cream/5 hover:bg-accent border border-cream/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <Mail className="h-4 w-4" />
              </a>
              <a href="https://maps.app.goo.gl/km1UqByPX8EH2fUa7" target="_blank" rel="noopener noreferrer" aria-label="Location" title="Arusha, Tanzania" className="h-11 w-11 rounded-full bg-cream/5 hover:bg-accent border border-cream/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <MapPin className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/tanzaniaunwrapped" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-11 w-11 rounded-full bg-cream/5 hover:bg-accent border border-cream/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.facebook.com/share/1DdsMsy2nE/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="h-11 w-11 rounded-full bg-cream/5 hover:bg-accent border border-cream/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/15 flex flex-col md:flex-row justify-between gap-4 text-sm text-cream/60">
          <p>© {new Date().getFullYear()} Tanzania Unwrapped. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
