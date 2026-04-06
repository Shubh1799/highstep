import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap, ArrowRight, Play, Footprints, Battery, Wifi, Globe,
  Building2, Plane, Trophy, ShoppingBag, Briefcase, Music,
  Leaf, BarChart3, Shield, ChevronRight, Star, TrendingUp, Activity
} from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import AnimatedCounter from '../components/ui/AnimatedCounter';

const useCases = [
  {
    icon: Globe,
    title: 'Smart Cities',
    desc: 'Transform high-traffic sidewalks, plazas, and public spaces into distributed energy micro-grids.',
    color: 'from-blue-500/20 to-blue-600/5',
    accent: '#1a6bff',
  },
  {
    icon: Plane,
    title: 'Airports & Transit',
    desc: 'Millions of departures daily. Every terminal walk generates measurable kilowatts of clean power.',
    color: 'from-electric/20 to-electric/5',
    accent: '#00ff88',
  },
  {
    icon: Trophy,
    title: 'Stadiums & Arenas',
    desc: 'Fan energy is literal. Concert crowds and sports fans become power generators during events.',
    color: 'from-yellow-500/20 to-yellow-600/5',
    accent: '#fbbf24',
  },
  {
    icon: ShoppingBag,
    title: 'Shopping Centers',
    desc: 'Malls log 50k+ footsteps daily. Power your stores with the energy of your own customers.',
    color: 'from-purple-500/20 to-purple-600/5',
    accent: '#a855f7',
  },
  {
    icon: Briefcase,
    title: 'Corporate Campuses',
    desc: 'Achieve ESG targets and demonstrate sustainability leadership to investors and employees.',
    color: 'from-cyan-500/20 to-cyan-600/5',
    accent: '#00d4ff',
  },
  {
    icon: Music,
    title: 'Events & Festivals',
    desc: 'Turn dance floors and walkways into live energy generators. Make every step part of the show.',
    color: 'from-pink-500/20 to-pink-600/5',
    accent: '#ec4899',
  },
];

const stats = [
  { icon: Zap, value: 7, suffix: 'J', label: 'Joules per footstep', desc: 'Up to 7 joules captured per step' },
  { icon: Leaf, value: 2.3, suffix: 'M', decimals: 1, label: 'kg CO₂ saved annually', desc: 'Per 1,000 sq ft installation' },
  { icon: Activity, value: 98, suffix: '%', label: 'System uptime', desc: 'Enterprise-grade reliability' },
  { icon: BarChart3, value: 120, suffix: '+', label: 'Installations worldwide', desc: 'And growing fast' },
];

const testimonials = [
  {
    quote: "HighStep tiles paid for themselves within 18 months while making our sustainability story undeniable to stakeholders.",
    author: "Priya Mehta",
    role: "Head of Sustainability, Indiranagar Smart City Project",
    avatar: "PM",
    color: "from-blue-500 to-blue-700",
  },
  {
    quote: "We generated 4,200 kWh at our 3-day music festival. Our audience loved knowing their dancing was literally powering the stage.",
    author: "Arjun Kapoor",
    role: "Events Director, Sunburn Festival",
    avatar: "AK",
    color: "from-electric-700 to-electric-600",
  },
  {
    quote: "The real-time dashboard is a public engagement tool in itself. Our passengers stop to watch the energy counter tick up.",
    author: "Sunita Rao",
    role: "Operations Lead, Kempegowda International Airport",
    avatar: "SR",
    color: "from-purple-600 to-purple-800",
  },
];

const steps = [
  {
    step: '01',
    icon: Footprints,
    title: 'Walk',
    desc: 'People walk across HighStep tiles — in lobbies, sidewalks, train stations, anywhere with foot traffic.',
  },
  {
    step: '02',
    icon: Zap,
    title: 'Convert',
    desc: 'Our patented piezoelectric-electromagnetic system captures the kinetic force and converts it into clean DC electricity.',
  },
  {
    step: '03',
    icon: Battery,
    title: 'Use',
    desc: 'Energy powers LED lighting, sensors, displays, EV charging points, or feeds directly into the building grid.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-mesh">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-100" />

        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-electric/5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-glow-blue/5 blur-3xl animate-pulse-slow" style={{animationDelay:'1.5s'}} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="badge mb-6 inline-flex">
                  <Zap className="w-3 h-3" />
                  Clean Energy · Smart Cities · Human Power
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display font-black text-5xl md:text-6xl xl:text-7xl leading-[1.05] mb-6"
              >
                Power the World<br />
                <span className="gradient-text">With Every Step.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
              >
                We turn footsteps into clean electricity through intelligent kinetic energy tiles — for cities, buildings, and events.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/contact" className="btn-primary text-base px-8 py-4" id="hero-demo-cta">
                  Request a Demo
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/technology" className="btn-secondary text-base px-8 py-4" id="hero-tech-cta">
                  <Play className="w-4 h-4 fill-current" />
                  See How It Works
                </Link>
              </motion.div>

              {/* Mini stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex gap-8 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { val: '120+', label: 'Installations' },
                  { val: '₹8K', label: 'Per tile from' },
                  { val: '7 J', label: 'Per footstep' },
                ].map(({ val, label }) => (
                  <div key={label}>
                    <div className="font-display font-bold text-2xl text-electric">{val}</div>
                    <div className="text-xs text-white/40 mt-0.5">{label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Tile Diagram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <TileDiagram />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-electric/40 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── TOTAL ENERGY COUNTER ── */}
      <section className="py-10 bg-navy-900/60 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
          <div className="energy-dot" />
          <div>
            <span className="text-white/50 text-sm font-mono">LIVE GLOBAL COUNTER</span>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-3xl text-electric">2,847,392</span>
              <span className="text-white/60 text-lg font-medium">kWh generated globally</span>
            </div>
          </div>
          <span className="hidden md:block text-white/20 text-2xl mx-4">|</span>
          <div className="text-white/50 text-sm">
            Equivalent to powering <span className="text-electric font-semibold">950 homes</span> for a month
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section-padding bg-mesh-subtle">
        <div className="section-container">
          <SectionHeader
            badge="How It Works"
            title="From Movement to ||Energy|| in Seconds"
            subtitle="Our patented tile system captures micro-movements from everyday foot traffic and converts them into measurable, usable clean power."
          />

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-20 left-[calc(16.67%+4rem)] right-[calc(16.67%+4rem)] h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map(({ step, icon: Icon, title, desc }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="glass-card-hover p-8 text-center relative group"
                >
                  <div className="text-xs font-mono font-bold text-electric/50 mb-6 tracking-widest">
                    STEP {step}
                  </div>
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-electric/10 flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-all duration-300 group-hover:shadow-glow-green">
                    <Icon className="w-8 h-8 text-electric" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-3">{title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/technology" className="btn-secondary">
              Explore the Full Technology
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY IT MATTERS (STATS) ── */}
      <section className="section-padding bg-navy-900/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern" />
        <div className="relative z-10 section-container">
          <SectionHeader
            badge="Why It Matters"
            title="Numbers That ||Tell the Story||"
            subtitle="Every tile installed is a node in a growing clean energy network. The numbers speak for themselves."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, value, suffix, decimals, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 text-center group hover:glow-border transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-electric/10 flex items-center justify-center mb-4 group-hover:bg-electric/20 transition-colors">
                  <Icon className="w-6 h-6 text-electric" />
                </div>
                <AnimatedCounter end={value} suffix={suffix} decimals={decimals || 0} />
                <p className="text-white/70 font-semibold text-sm mt-2 mb-1">{label}</p>
                <p className="text-white/40 text-xs">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            badge="Applications"
            title="Anywhere Humans ||Walk||"
            subtitle="From busy transit hubs to intimate event spaces, every high-traffic location is an energy opportunity."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map(({ icon: Icon, title, desc, color, accent }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`glass-card-hover p-7 group bg-gradient-to-br ${color}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${accent}20`, border: `1px solid ${accent}30` }}
                >
                  <Icon className="w-6 h-6" style={{ color: accent }} />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-1 text-xs font-semibold mt-4 transition-colors"
                  style={{ color: accent }}
                >
                  Learn more <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <section className="section-padding relative overflow-hidden bg-navy-900/50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,255,136,0.07)_0%,transparent_70%)]" />
        </div>
        <div className="relative z-10 section-container">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeader
              badge="Impact"
              title="Energy You Can See. ||Impact You Can Measure||."
              subtitle="HighStep installations come with a real-time dashboard that tracks energy output, foot traffic, CO₂ savings, and more — giving you data for ESG reporting and public engagement."
            />

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: Leaf, label: 'CO₂ Reduction', desc: 'Every kWh from tiles = one less from the fossil-fuel grid' },
                { icon: TrendingUp, label: 'ESG Reporting', desc: 'Automated data exports for sustainability disclosures' },
                { icon: BarChart3, label: 'Energy Dashboard', desc: 'Real-time monitoring of output, traffic, and savings' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="glass-card p-6 text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-electric/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-electric" />
                  </div>
                  <h4 className="font-display font-semibold text-white mb-2">{label}</h4>
                  <p className="text-white/50 text-sm">{desc}</p>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn-primary text-base px-10 py-4">
              Partner With Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            badge="Testimonials"
            title="Trusted by ||Cities & Organizers||"
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ quote, author, role, avatar, color }, i) => (
              <motion.div
                key={author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-7 flex flex-col"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-electric fill-electric" />
                  ))}
                </div>
                <blockquote className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
                  "{quote}"
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-sm font-bold font-display shrink-0`}>
                    {avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{author}</div>
                    <div className="text-xs text-white/45">{role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section-padding">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, #0e1a2e 0%, #132340 50%, #0e1a2e 100%)',
              border: '1px solid rgba(0,255,136,0.2)',
              boxShadow: '0 0 80px rgba(0,255,136,0.08)',
            }}
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-50" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />

            <div className="relative z-10">
              <span className="badge mb-5 inline-flex">Ready to start?</span>
              <h2 className="font-display font-black text-4xl md:text-5xl mb-4">
                Let's Build <span className="gradient-text">Energy-Generating</span><br />Spaces Together.
              </h2>
              <p className="text-white/55 text-lg mb-10 max-w-2xl mx-auto">
                Join 120+ installations worldwide. Our team will design a custom solution for your space — from small lobbies to entire city districts.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/contact" className="btn-primary text-base px-10 py-4" id="cta-contact">
                  Get in Touch
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/case-studies" className="btn-secondary text-base px-8 py-4">
                  View Case Studies
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* ── Tile Diagram Component ── */
function TileDiagram() {
  const tileGrid = Array.from({ length: 16 }, (_, i) => i);
  const activeDelays = [0, 0.3, 0.6, 0.1, 0.8, 0.4, 1.1, 0.2, 0.7, 0.5, 0.9, 0.35, 1.2, 0.15, 0.75, 0.55];

  return (
    <div className="relative w-80 h-80 md:w-96 md:h-96">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-3xl bg-electric/5 blur-3xl" />
      {/* Main tile grid */}
      <div className="relative z-10 w-full h-full glass-card p-4 rounded-3xl" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
        <div className="grid grid-cols-4 gap-2 h-full">
          {tileGrid.map((i) => (
            <motion.div
              key={i}
              className="rounded-xl relative overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(0,255,136,0.06)',
                border: '1px solid rgba(0,255,136,0.15)',
              }}
              animate={{
                backgroundColor: [
                  'rgba(0,255,136,0.06)',
                  'rgba(0,255,136,0.25)',
                  'rgba(0,255,136,0.06)',
                ],
                borderColor: [
                  'rgba(0,255,136,0.15)',
                  'rgba(0,255,136,0.6)',
                  'rgba(0,255,136,0.15)',
                ],
                boxShadow: [
                  '0 0 0px rgba(0,255,136,0)',
                  '0 0 12px rgba(0,255,136,0.4)',
                  '0 0 0px rgba(0,255,136,0)',
                ],
              }}
              transition={{
                duration: 2,
                delay: activeDelays[i],
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{
                backgroundColor: 'rgba(0,255,136,0.3)',
                scale: 0.95,
              }}
            />
          ))}
        </div>

        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="glass-card px-4 py-2 text-center" style={{ border: '1px solid rgba(0,255,136,0.3)' }}>
            <div className="text-electric font-mono font-bold text-xs">LIVE OUTPUT</div>
            <div className="font-display font-black text-2xl text-white">4.7 W</div>
            <div className="text-white/40 text-xs">per m²</div>
          </div>
        </div>
      </div>

      {/* Floating labels */}
      <div className="absolute -right-4 top-1/4 glass-card px-3 py-2" style={{ border: '1px solid rgba(0,255,136,0.25)' }}>
        <div className="text-electric text-xs font-mono">↑ 7J / step</div>
      </div>
      <div className="absolute -left-4 bottom-1/4 glass-card px-3 py-2" style={{ border: '1px solid rgba(0,212,255,0.25)' }}>
        <div className="text-glow-teal text-xs font-mono">IoT Ready</div>
      </div>
      <div className="absolute top-0 left-1/3 -translate-y-1/2 glass-card px-3 py-2" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
        <div className="text-electric text-xs font-mono flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse inline-block" />
          Active
        </div>
      </div>
    </div>
  );
}
