import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Users, Zap, TrendingUp, ArrowRight, Quote } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const caseStudies = [
  {
    id: 'indiranagar-plaza',
    location: 'Indiranagar Smart City Plaza, Bengaluru',
    type: 'Urban Public Square',
    client: 'Bruhat Bengaluru Mahanagara Palike (BBMP)',
    year: '2024',
    area: '1,200 m²',
    tiles: 480,
    traffic: '42,000 steps/day',
    energyGenerated: '18,400 kWh/year',
    co2Saved: '14.7 tonnes CO₂/year',
    image: null,
    outcomes: [
      'Powers all 38 streetlights on the plaza perimeter',
      'Public energy display board engaged 200K+ visitors',
      'Became a model for 3 other Indian cities',
      'Covered in The Hindu, Times of India, and NDTV',
    ],
    testimonial: {
      quote: "The Indiranagar plaza project changed how we think about urban infrastructure. The tiles paid for themselves in energy savings within 2 years, and the public engagement was beyond anything we expected.",
      author: "Rajesh Kumar, Deputy Commissioner, BBMP Smart City Mission",
    },
    color: '#1a6bff',
    tag: 'Smart City',
  },
  {
    id: 'kempegowda-airport',
    location: 'Kempegowda International Airport T2, Bengaluru',
    type: 'Airport Terminal',
    client: 'Bangalore International Airport Limited (BIAL)',
    year: '2024',
    area: '3,800 m²',
    tiles: 1520,
    traffic: '180,000 steps/day',
    energyGenerated: '71,200 kWh/year',
    co2Saved: '56.8 tonnes CO₂/year',
    image: null,
    outcomes: [
      'Powers all check-in area signage and information displays',
      'Integrated with BIAL\'s sustainability dashboard for public reporting',
      'LEED Platinum credits earned for the terminal',
      'Featured in Airports Council International case study',
    ],
    testimonial: {
      quote: "Passengers stop and look at our energy counter in real time. It changes how they think about airports. This project has been a win on every dimension — operational, environmental, and reputational.",
      author: "Sunita Rao, Head of Operations, BIAL",
    },
    color: '#00ff88',
    tag: 'Airport',
  },
  {
    id: 'sunburn-festival',
    location: 'Sunburn Festival, Goa',
    type: 'Outdoor Music Festival',
    client: 'Percept Live',
    year: '2024',
    area: '2,500 m²',
    tiles: 1000,
    traffic: '350,000 total steps over 3 days',
    energyGenerated: '4,200 kWh over event',
    co2Saved: '2.8 tonnes CO₂ per event',
    image: null,
    outcomes: [
      'Energy used to power 40% of stage lighting on Day 1',
      'Live crowd energy counter projected on main stage screen',
      'Featured in Billboard India, Rolling Stone India',
      'Audience-generated energy concept shared 800K+ times on social',
    ],
    testimonial: {
      quote: "We promised our audience an eco-festival and HighStep let us prove it in real time. Every person dancing knew they were powering the party. That kind of engagement is priceless.",
      author: "Arjun Kapoor, Events Director, Percept Live",
    },
    color: '#ec4899',
    tag: 'Event',
  },
];

function MetricChip({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div>
        <div className="text-xs text-white/40 mb-0.5">{label}</div>
        <div className="font-semibold text-sm text-white">{value}</div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 section-container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6 inline-flex">Real Results</span>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Proof in <span className="gradient-text">Every Step</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              From bustling airports to festival dance floors, here's what happens when cities and organizations put HighStep to work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding">
        <div className="section-container space-y-20">
          {caseStudies.map(({ id, location, type, client, year, area, tiles, traffic, energyGenerated, co2Saved, outcomes, testimonial, color, tag }, i) => (
            <motion.div
              key={id}
              id={id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card overflow-hidden rounded-3xl" style={{ border: `1px solid ${color}25` }}>
                {/* Header bar */}
                <div className="px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/8"
                  style={{ background: `linear-gradient(135deg, ${color}12, transparent)` }}>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full font-mono" style={{ color, background: `${color}20` }}>
                        {tag}
                      </span>
                      <span className="text-white/30 text-xs">{year}</span>
                    </div>
                    <h2 className="font-display font-black text-xl md:text-2xl text-white">{location}</h2>
                    <p className="text-white/45 text-sm mt-0.5">{client}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <MapPin className="w-4 h-4" style={{ color }} />
                    {type}
                  </div>
                </div>

                <div className="p-8">
                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
                    <MetricChip icon={MapPin} label="Area" value={area} color={color} />
                    <MetricChip icon={Zap} label="Tiles" value={`${tiles} tiles`} color={color} />
                    <MetricChip icon={Users} label="Foot Traffic" value={traffic} color={color} />
                    <MetricChip icon={Zap} label="Energy Generated" value={energyGenerated} color={color} />
                    <MetricChip icon={TrendingUp} label="CO₂ Saved" value={co2Saved} color={color} />
                    <div className="flex items-center justify-center p-4 rounded-xl col-span-1"
                      style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                      <div className="text-center">
                        <div className="font-display font-black text-3xl" style={{ color }}>{tiles}</div>
                        <div className="text-white/40 text-xs">tiles installed</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Outcomes */}
                    <div>
                      <h3 className="font-display font-bold text-white mb-4">Key Outcomes</h3>
                      <ul className="space-y-3">
                        {outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                              style={{ background: `${color}20` }}>
                              <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                            </div>
                            <span className="text-white/70 text-sm leading-relaxed">{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Testimonial */}
                    <div className="rounded-2xl p-6" style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                      <Quote className="w-8 h-8 mb-4 opacity-40" style={{ color }} />
                      <blockquote className="text-white/75 text-sm leading-relaxed mb-5 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-navy-950" style={{ background: color }}>
                          {testimonial.author.split(' ')[0][0]}{testimonial.author.split(' ')[1][0]}
                        </div>
                        <div className="text-sm text-white/55">{testimonial.author}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4">
            Ready to write your <span className="gradient-text">own case study?</span>
          </h2>
          <p className="text-white/55 mb-8">Join installations across India and beyond. Your space could be next.</p>
          <Link to="/contact" className="btn-primary text-base px-10 py-4">
            Start Your Project <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
