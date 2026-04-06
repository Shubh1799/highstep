import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Shield, Cpu, BarChart3, Wifi, Layers, Thermometer, Droplets, ArrowRight, CheckCircle } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const tileSpecs = [
  { label: 'Tile Size', value: '500mm × 500mm' },
  { label: 'Load Capacity', value: '1,000 kg / tile' },
  { label: 'Energy Output', value: '5–7 J per step' },
  { label: 'IP Rating', value: 'IP67 (weatherproof)' },
  { label: 'Operating Temp', value: '-20°C to +70°C' },
  { label: 'Lifespan', value: '25+ years' },
  { label: 'Warranty', value: '10 years' },
  { label: 'Install Time', value: '< 2 hrs per 10 m²' },
];

const conversionSteps = [
  { num: '1', title: 'Pressure Applied', desc: 'Foot strikes the tile surface — force travels through the load-distribution layer.' },
  { num: '2', title: 'Mechanical Compression', desc: 'Piezoelectric crystals and electromagnetic coils deform under load, creating voltage differentials.' },
  { num: '3', title: 'Rectification', desc: 'AC output from piezo elements is converted to stable DC via an onboard rectifier circuit.' },
  { num: '4', title: 'Power Conditioning', desc: 'Voltage is regulated and smoothed, making it compatible with standard building electrical systems.' },
  { num: '5', title: 'Output & Storage', desc: 'Energy feeds into a supercapacitor or battery buffer then distributes to appliances or the grid.' },
];

const iotFeatures = [
  'Real-time energy monitoring via MQTT / REST API',
  'BACnet & Modbus integration with BMS systems',
  'MQTT-based push alerts for anomalies',
  'OTA (over-the-air) firmware updates',
  'Edge computing onboard — works without cloud',
  'Compatible with AWS IoT, Azure IoT Hub, Google Cloud IoT',
  'REST API with JSON data export',
  'GDPR-compliant data handling',
];

const dashboardMetrics = [
  { icon: Zap, label: 'Energy Output', value: '4.7 kW', sub: 'Real-time' },
  { icon: BarChart3, label: 'Daily Total', value: '112 kWh', sub: 'Today' },
  { icon: Layers, label: 'Active Tiles', value: '248/250', sub: '99.2% uptime' },
  { icon: Cpu, label: 'Foot Traffic', value: '18,420', sub: 'Steps today' },
];

export default function Technology() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(26,107,255,0.1)_0%,transparent_60%)]" />
        <div className="relative z-10 section-container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6 inline-flex">The Technology</span>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              The Technology<br />
              <span className="gradient-text">Behind the Tiles</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              Three years of R&D. 47 patents. One mission: make every square metre of walkable space generate clean electricity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* A. Tile System */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge mb-4 inline-flex">A. The Tile System</span>
              <h2 className="font-display font-black text-3xl md:text-4xl mb-6">
                Built for the <span className="gradient-text">Real World</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                HighStep tiles are engineered to survive the harshest conditions — from monsoon-soaked outdoor plazas to aircraft-trodden airport terminals. The modular design means any shape, any size, any installation.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { icon: Shield, text: 'Military-grade impact resistance — survives 1 tonne per tile' },
                  { icon: Droplets, text: 'IP67 weatherproof — fully waterproof and dust-sealed' },
                  { icon: Thermometer, text: 'Operates from -20°C to 70°C without degradation' },
                  { icon: Layers, text: 'Fully modular — swap any tile without disrupting others' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-electric/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-electric" />
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Spec table */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-bold text-lg mb-5 text-electric">Technical Specifications</h3>
              <div className="space-y-3">
                {tileSpecs.map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2.5 border-b border-white/8 last:border-0">
                    <span className="text-white/50 text-sm">{label}</span>
                    <span className="text-white font-semibold text-sm font-mono">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. Energy Conversion */}
      <section className="section-padding bg-navy-900/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern" />
        <div className="relative z-10 section-container">
          <SectionHeader
            badge="B. Energy Conversion"
            title="Mechanical to ||Electrical|| — Here's How"
            subtitle="We use a hybrid piezoelectric-electromagnetic system that captures energy at multiple levels of the step cycle."
          />

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-electric/60 via-electric/20 to-transparent" />

            <div className="space-y-6">
              {conversionSteps.map(({ num, title, desc }, i) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-6 pl-0"
                >
                  <div className="relative shrink-0 w-10 h-10 rounded-full bg-electric flex items-center justify-center text-navy-950 font-bold font-display text-sm z-10">
                    {num}
                  </div>
                  <div className="glass-card p-5 flex-1">
                    <h4 className="font-display font-bold text-white mb-1.5">{title}</h4>
                    <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Smart Integration */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge mb-4 inline-flex">C. Smart Integration</span>
              <h2 className="font-display font-black text-3xl md:text-4xl mb-6">
                <span className="gradient-text">IoT-Ready</span> from Day One
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Every HighStep installation includes an onboard microcontroller with wireless connectivity. Tiles talk to your building management system — natively.
              </p>
              <div className="space-y-3">
                {iotFeatures.map((feat) => (
                  <div key={feat} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-electric shrink-0" />
                    <span className="text-white/70 text-sm">{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {/* D. Dashboard Preview */}
              <span className="badge mb-4 inline-flex"><BarChart3 className="w-3 h-3" /> D. Data Dashboard</span>
              <h2 className="font-display font-bold text-2xl mb-6">Live Energy Intelligence</h2>

              <div className="glass-card p-6" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/60 text-sm font-mono">HIGHSTEP DASHBOARD</span>
                  <span className="flex items-center gap-1.5 text-electric text-xs font-mono">
                    <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {dashboardMetrics.map(({ icon: Icon, label, value, sub }) => (
                    <div key={label} className="bg-white/5 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 text-electric/70" />
                        <span className="text-white/40 text-xs">{label}</span>
                      </div>
                      <div className="font-display font-bold text-xl text-white">{value}</div>
                      <div className="text-white/30 text-xs mt-0.5">{sub}</div>
                    </div>
                  ))}
                </div>

                {/* Fake chart bars */}
                <div>
                  <div className="text-white/40 text-xs mb-3 font-mono">HOURLY OUTPUT (kWh)</div>
                  <div className="flex items-end gap-1.5 h-20">
                    {[40, 65, 80, 55, 90, 70, 85, 60, 75, 95, 80, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        className="flex-1 rounded-t-sm"
                        style={{ background: `linear-gradient(to top, rgba(0,255,136,0.8), rgba(0,255,136,0.3))` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4">
            Ready to see the tiles <span className="gradient-text">in action?</span>
          </h2>
          <p className="text-white/55 mb-8">Request a technical deep-dive with our engineering team.</p>
          <Link to="/contact" className="btn-primary text-base px-10 py-4">
            Book a Technical Demo <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
