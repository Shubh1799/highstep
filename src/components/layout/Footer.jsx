import { Link } from 'react-router-dom';
import { Zap, X, Link as LinkIcon, Video, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Technology', to: '/technology' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Case Studies', to: '/case-studies' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Request Demo', to: '/contact' },
    { label: 'Press', to: '/about' },
  ],
  Solutions: [
    { label: 'Smart Cities', to: '/solutions' },
    { label: 'Airports & Transit', to: '/solutions' },
    { label: 'Stadiums & Events', to: '/solutions' },
    { label: 'Corporate Campuses', to: '/solutions' },
  ],
};

const socialLinks = [
  { Icon: X, href: '#', label: 'Twitter' },
  { Icon: LinkIcon, href: '#', label: 'LinkedIn' },
  { Icon: Video, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-950 border-t border-white/8">
      {/* Subtle glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-electric opacity-20" />
                <Zap className="relative z-10 w-5 h-5 text-electric" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl">
                High<span className="text-electric">Step</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Turning every footstep into clean electricity. Building the infrastructure that powers cities through human movement.
            </p>

            {/* Contact info */}
            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-electric/60 shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-electric/60 shrink-0" />
                <span>hello@highstep.energy</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-electric/60 shrink-0" />
                <span>+91 80 4567 8900</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-electric hover:border-electric/40 hover:bg-electric/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display font-semibold text-sm text-white/80 mb-4 uppercase tracking-wider">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-white/50 hover:text-electric transition-colors duration-200 flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass-card p-6 mb-12 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div>
            <h4 className="font-display font-semibold text-white mb-1">Stay updated on the energy revolution</h4>
            <p className="text-sm text-white/50">Get the latest from HighStep — no spam, just clean energy news.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-64 bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30"
            />
            <button className="btn-primary text-sm px-5 py-2.5 whitespace-nowrap">Subscribe</button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-white/8">
          <p className="text-white/30 text-xs">
            © 2025 HighStep Energy Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
