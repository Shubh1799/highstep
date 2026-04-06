import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Building, Music, Megaphone, ArrowRight, CheckCircle } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const segments = [
  {
    id: 'cities',
    icon: Globe,
    badge: 'For Cities & Governments',
    headline: 'Turn Sidewalks Into Power Plants.',
    color: '#1a6bff',
    colorBg: 'rgba(26,107,255,0.08)',
    colorBorder: 'rgba(26,107,255,0.25)',
    desc: 'Every smart city has the same challenge: reduce carbon footprint without reducing the quality of life. HighStep transforms the infrastructure that already exists — pavements, public squares, metro stations — into distributed energy generators. No new land, no ugly panels, no disruption.',
    features: [
      'Compatible with existing pavement and flooring specs',
      'Integrates with city-wide IoT and smart grid systems',
      'Public dashboards for citizen engagement',
      'CO₂ impact reports for climate compliance',
      'Scalable from pilot blocks to district-wide rollouts',
      'Low maintenance — no moving parts exposed to elements',
    ],
    stats: [
      { val: '50K+', label: 'Daily steps per block' },
      { val: '3.2 MWh', label: 'Annual per 100m stretch' },
      { val: '₹0', label: 'Additional land cost' },
    ],
    cta: 'Start a City Pilot',
  },
  {
    id: 'developers',
    icon: Building,
    badge: 'For Commercial Developers',
    headline: 'Add Visible Sustainability to Your Buildings.',
    color: '#00ff88',
    colorBg: 'rgba(0,255,136,0.08)',
    colorBorder: 'rgba(0,255,136,0.25)',
    desc: "Sustainable buildings command a 10–30% premium in rents and valuations. HighStep tiles make that sustainability visible — not just on paper but in real-time dashboards and glowing energy counters that tenants and visitors interact with every day. A powerful ESG story you can walk on.",
    features: [
      'Seamless integration with LEED and GRIHA certification requirements',
      'Automated ESG data exports for annual reporting',
      'Tenant-facing energy dashboards for lobbies',
      'Covers common areas, corridors, parking lots',
      'Compatible with smart building BMS systems',
      'Available in custom finishes to match architecture',
    ],
    stats: [
      { val: '10–30%', label: 'Rental premium uplift' },
      { val: 'LEED', label: 'Credits eligible' },
      { val: '10yr', label: 'Warranty coverage' },
    ],
    cta: 'Book Developer Consult',
  },
  {
    id: 'events',
    icon: Music,
    badge: 'For Event Organizers',
    headline: 'Make Every Step Part of the Show.',
    color: '#ec4899',
    colorBg: 'rgba(236,72,153,0.08)',
    colorBorder: 'rgba(236,72,153,0.25)',
    desc: "At 50,000-person festivals, concerts and sporting events, there is an enormous untapped reservoir of kinetic energy. Every dance move, every lap of the stadium, every rush to the stage — all of it can power the PA system, the lights, the screens. And the crowd loves being part of it.",
    features: [
      'Rapid deployment and teardown — 2 hours per 500 m²',
      'Ruggedized for outdoor festival environments',
      'Live crowd energy counter on stage screens',
      'Branded tile designs for activation partnerships',
      'Powers: stage lighting, sound systems, displays',
      'Post-event energy report for press releases',
    ],
    stats: [
      { val: '4,200', label: 'kWh at a 3-day festival' },
      { val: '2 hrs', label: 'Setup time per 500 m²' },
      { val: '100%', label: 'Crowd engagement rate' },
    ],
    cta: 'Plan Your Event Installation',
  },
  {
    id: 'brands',
    icon: Megaphone,
    badge: 'For Brands & Activations',
    headline: 'Let Your Audience Generate Energy for Your Brand.',
    color: '#a855f7',
    colorBg: 'rgba(168,85,247,0.08)',
    colorBorder: 'rgba(168,85,247,0.25)',
    desc: 'Experience marketing that literally generates power. Place branded HighStep tiles at your activation, let visitors walk across them, and show a live counter of the energy they create. It is interactive, memorable, and deeply tied to sustainability values that resonate with modern consumers.',
    features: [
      'Custom branding: tile surface graphics and colors',
      'Interactive live display showing energy generated',
      'Social media integration — shareable energy moments',
      'Modular setup fits any activation footprint',
      'Powered products directly from tile output',
      'Brand mentions in HighStep global press coverage',
    ],
    stats: [
      { val: '8x', label: 'Dwell time vs static display' },
      { val: '92%', label: 'Brand recall among users' },
      { val: '#1', label: 'Most shared activation format' },
    ],
    cta: 'Design a Brand Activation',
  },
];

export default function Solutions() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 section-container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6 inline-flex">Solutions</span>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              One Technology,<br /><span className="gradient-text">Infinite Applications</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              Whether you run a city, build commercial spaces, organize events, or activate brand experiences — HighStep has a tailored solution for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Segment sections */}
      {segments.map(({ id, icon: Icon, badge, headline, color, colorBg, colorBorder, desc, features, stats, cta }, i) => (
        <section key={id} id={id} className={`section-padding ${i % 2 === 1 ? 'bg-navy-900/40' : ''}`}>
          <div className="section-container">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={i % 2 === 1 ? 'lg:col-start-1' : ''}
              >
                <span className="badge mb-4 inline-flex" style={{ color, background: colorBg, borderColor: colorBorder }}>
                  <Icon className="w-3 h-3" />
                  {badge}
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl mb-5 leading-tight">
                  {headline}
                </h2>
                <p className="text-white/60 leading-relaxed mb-8">{desc}</p>
                <div className="space-y-2.5 mb-8">
                  {features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                      <span className="text-white/70 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-primary" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)`, boxShadow: `0 4px 24px ${color}40` }}>
                  {cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Stats card */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className={i % 2 === 1 ? 'lg:col-start-2' : ''}
              >
                <div
                  className="glass-card p-8 rounded-3xl"
                  style={{ border: `1px solid ${colorBorder}`, background: colorBg }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ background: `${color}20`, border: `1px solid ${color}40` }}
                    >
                      <Icon className="w-6 h-6" style={{ color }} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-white">{badge.replace('For ', '')}</div>
                      <div className="text-xs text-white/40">Key metrics</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {stats.map(({ val, label }) => (
                      <div key={label} className="text-center">
                        <div className="font-display font-black text-2xl mb-1" style={{ color }}>{val}</div>
                        <div className="text-white/45 text-xs leading-tight">{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Decorative tile grid */}
                  <div className="grid grid-cols-6 gap-1">
                    {Array.from({ length: 18 }).map((_, j) => (
                      <motion.div
                        key={j}
                        className="h-4 rounded-sm"
                        style={{ background: colorBg, border: `1px solid ${colorBorder}` }}
                        animate={{
                          backgroundColor: [colorBg, `${color}30`, colorBg],
                        }}
                        transition={{
                          duration: 2,
                          delay: (j * 0.12) % 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding bg-navy-900/40">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4">
            Not sure which solution fits? <span className="gradient-text">Let's talk.</span>
          </h2>
          <p className="text-white/55 mb-8">Our team will design a custom HighStep deployment for your specific context.</p>
          <Link to="/contact" className="btn-primary text-base px-10 py-4">
            Get a Custom Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
