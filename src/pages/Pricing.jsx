import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, ChevronDown, Zap, Wifi, BarChart3, X } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const tilePlans = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Energy generation only',
    pricePerTile: { min: 8000, max: 12000 },
    pricePerSqft: { min: 3200, max: 4800 },
    color: '#00d4ff',
    icon: Zap,
    popular: false,
    features: [
      'Piezo-electromagnetic energy harvesting',
      'Standard 500mm × 500mm tile size',
      'IP67 weatherproofing',
      '1,000 kg load capacity',
      'DC power output',
      'Basic onboard rectifier',
      'Installation included',
      'Wiring & controller unit',
      '5-year warranty',
      'Annual maintenance visit',
    ],
    notIncluded: ['LED lighting', 'IoT/data connectivity', 'Software dashboard', 'Real-time monitoring'],
  },
  {
    id: 'smart',
    name: 'Smart',
    tagline: 'Energy + LED lighting',
    pricePerTile: { min: 12000, max: 18000 },
    pricePerSqft: { min: 4800, max: 7200 },
    color: '#00ff88',
    icon: Wifi,
    popular: true,
    features: [
      'Everything in Basic',
      'Integrated edge-lit LED strips',
      'Light intensity responds to foot traffic',
      'Multiple color options',
      'Wider power output range',
      'Enhanced power conditioning',
      'Installation included',
      'All wiring & smart controller',
      '7-year warranty',
      'Bi-annual maintenance visits',
    ],
    notIncluded: ['Full IoT data tracking', 'Cloud dashboard', 'API access'],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Energy + LED + Data (IoT)',
    pricePerTile: { min: 18000, max: 30000 },
    pricePerSqft: { min: 7200, max: 12000 },
    color: '#a855f7',
    icon: BarChart3,
    popular: false,
    features: [
      'Everything in Smart',
      'Full IoT connectivity (WiFi/LoRa/4G)',
      'Real-time energy monitoring dashboard',
      'REST API & Webhooks',
      'BMS / smart grid integration',
      'CO₂ impact tracking & ESG reports',
      'Foot traffic analytics',
      'OTA firmware updates',
      '10-year comprehensive warranty',
      'Quarterly maintenance + 24/7 remote monitoring',
    ],
    notIncluded: [],
  },
];

const faqs = [
  {
    q: 'Does the installation disrupt ongoing operations?',
    a: 'Minimal disruption. Our team works in phases and can do overnight installations for active commercial spaces. 10 m² takes under 2 hours.',
  },
  {
    q: 'Can the tiles be removed and reinstalled elsewhere?',
    a: 'Yes. The modular design means tiles can be removed, transported, and reinstalled with no performance loss. Ideal for event deployments.',
  },
  {
    q: 'What happens if one tile fails?',
    a: 'Each tile operates independently. A single tile failure doesn\'t affect others. Faulty tiles can be hot-swapped in minutes without tools.',
  },
  {
    q: 'Is finance/leasing available?',
    a: 'Yes. We offer monthly EMI plans, lease-to-own options, and energy performance contracts (EPC) where you pay from your energy savings.',
  },
  {
    q: 'What does the installation include?',
    a: 'All plans include: tile supply, installation labour, sub-floor preparation, all wiring, a central controller unit, and basic commissioning. Software and IoT connectivity depend on plan.',
  },
  {
    q: 'Can I mix tile variants in one installation?',
    a: 'Absolutely. Many clients use Basic tiles in back-of-house areas and Smart/Premium tiles in customer-facing areas. All variants are cross-compatible.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-medium text-white group-hover:text-electric transition-colors">{q}</span>
        <ChevronDown className={`w-5 h-5 text-white/40 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-electric' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-white/60 text-sm leading-relaxed">{a}</p>
      </motion.div>
    </div>
  );
}

export default function Pricing() {
  const [pricingMode, setPricingMode] = useState('tile'); // 'tile' | 'sqft'

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 section-container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6 inline-flex">Transparent Pricing</span>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Simple, <span className="gradient-text">Straightforward</span> Pricing
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              Every plan includes installation, wiring, controller unit, and basic software. No hidden fees.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section-padding">
        <div className="section-container">
          {/* Toggle */}
          <div className="flex justify-center mb-12">
            <div className="glass-card p-1 flex gap-1 rounded-xl">
              <button
                onClick={() => setPricingMode('tile')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  pricingMode === 'tile' ? 'bg-electric text-navy-950' : 'text-white/60 hover:text-white'
                }`}
              >
                Per Tile
              </button>
              <button
                onClick={() => setPricingMode('sqft')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  pricingMode === 'sqft' ? 'bg-electric text-navy-950' : 'text-white/60 hover:text-white'
                }`}
              >
                Per Sq Ft
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {tilePlans.map(({ id, name, tagline, pricePerTile, pricePerSqft, color, icon: Icon, popular, features, notIncluded }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative glass-card flex flex-col overflow-hidden ${popular ? 'scale-[1.02]' : ''}`}
                style={{ border: popular ? `1px solid ${color}50` : '1px solid rgba(255,255,255,0.08)' }}
              >
                {popular && (
                  <div className="text-center py-1.5 text-xs font-bold text-navy-950 font-display tracking-wide" style={{ background: color }}>
                    MOST POPULAR
                  </div>
                )}

                <div className="p-7 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">{name}</h3>
                      <p className="text-white/45 text-xs">{tagline}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="font-display font-black text-3xl text-white mb-1">
                      {pricingMode === 'tile' ? (
                        <>₹{(pricePerTile.min/1000).toFixed(0)}K – ₹{(pricePerTile.max/1000).toFixed(0)}K</>
                      ) : (
                        <>₹{(pricePerSqft.min).toLocaleString()} – ₹{(pricePerSqft.max).toLocaleString()}</>
                      )}
                    </div>
                    <div className="text-white/40 text-xs">
                      {pricingMode === 'tile' ? 'per tile (500mm × 500mm)' : 'per sq ft'}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2.5 flex-1 mb-6">
                    {features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                        <span className="text-white/70 text-sm">{f}</span>
                      </div>
                    ))}
                    {notIncluded.map((f) => (
                      <div key={f} className="flex items-start gap-2.5 opacity-35">
                        <X className="w-4 h-4 shrink-0 mt-0.5 text-white/40" />
                        <span className="text-white/50 text-sm line-through">{f}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="block text-center py-3 rounded-xl font-semibold font-display text-sm transition-all duration-300"
                    style={{
                      background: popular ? color : `${color}15`,
                      color: popular ? '#04070f' : color,
                      border: `1px solid ${color}40`,
                    }}
                  >
                    Get a Quote →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Includes note */}
          <div className="glass-card p-6 text-center max-w-2xl mx-auto">
            <h4 className="font-display font-semibold text-white mb-2">All plans include:</h4>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60">
              {['Professional installation', 'All wiring', 'Controller unit', 'Basic software', 'Site assessment', 'Compliance certification'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-electric" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-navy-900/40">
        <div className="section-container">
          <SectionHeader badge="FAQ" title="Common ||Questions||" />
          <div className="max-w-3xl mx-auto glass-card p-8">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="section-padding">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4">
            Large-scale project? <span className="gradient-text">Let's build a custom plan.</span>
          </h2>
          <p className="text-white/55 mb-8">Volume discounts, performance contracts, and custom financing available for enterprise clients.</p>
          <Link to="/contact" className="btn-primary text-base px-10 py-4">
            Talk to Sales <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
