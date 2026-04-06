import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Building, Zap, Users, MessageSquare, CheckCircle, Calculator } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const projectTypes = [
  'Smart City / Government',
  'Commercial Building',
  'Airport / Transit Hub',
  'Shopping Mall / Retail',
  'Stadium / Arena',
  'Event / Festival',
  'Corporate Campus',
  'Other',
];

// kWh per 1000 footsteps
const ENERGY_PER_1K_STEPS = 7; // Joules per step × 1000 / 3600000 in kWh ≈ rough demo

function ImpactCalculator() {
  const [traffic, setTraffic] = useState(10000);

  const energy = useMemo(() => {
    // Each step ~6J on average, converted to kWh
    const joulesPerStep = 6;
    const dailyKwh = (traffic * joulesPerStep) / 3_600_000;
    const annualKwh = dailyKwh * 365;
    const co2Saved = annualKwh * 0.82; // kg CO2 per kWh (India grid factor)
    const homesEquivalent = Math.round(annualKwh / 2400); // avg home ~2400 kWh/yr
    const tilesNeeded = Math.ceil(traffic / 200); // rough: 200 steps per tile per day
    return {
      dailyKwh: dailyKwh.toFixed(2),
      annualKwh: annualKwh.toFixed(1),
      co2: co2Saved.toFixed(1),
      homes: homesEquivalent || '< 1',
      tiles: tilesNeeded,
    };
  }, [traffic]);

  return (
    <div className="glass-card p-7 rounded-2xl" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-electric" />
        </div>
        <div>
          <h3 className="font-display font-bold text-white">Impact Calculator</h3>
          <p className="text-white/45 text-xs">Estimate your energy potential</p>
        </div>
      </div>

      <div className="mb-6">
        <label className="text-sm text-white/60 mb-3 block">
          Daily foot traffic: <span className="text-electric font-bold">{traffic.toLocaleString()} steps/day</span>
        </label>
        <input
          type="range"
          min={1000}
          max={500000}
          step={1000}
          value={traffic}
          onChange={(e) => setTraffic(Number(e.target.value))}
          className="w-full accent-electric"
          id="traffic-slider"
        />
        <div className="flex justify-between text-xs text-white/30 mt-1">
          <span>1K</span>
          <span>250K</span>
          <span>500K</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Daily Energy', value: `${energy.dailyKwh} kWh`, color: '#00ff88' },
          { label: 'Annual Energy', value: `${energy.annualKwh} kWh`, color: '#00ff88' },
          { label: 'CO₂ Saved/yr', value: `${energy.co2} kg`, color: '#00d4ff' },
          { label: 'Homes Powered', value: energy.homes, color: '#a855f7' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white/5 rounded-xl p-4">
            <div className="text-xs text-white/40 mb-1">{label}</div>
            <div className="font-display font-bold text-xl" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 rounded-xl bg-electric/10 border border-electric/20">
        <p className="text-electric text-xs font-semibold text-center">
          Estimated tiles needed: <strong>{energy.tiles}</strong> ({(energy.tiles * 0.25).toFixed(1)} m²)
        </p>
      </div>
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', org: '', email: '', phone: '', projectType: '', traffic: '', message: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,255,136,0.06)_0%,transparent_60%)]" />
        <div className="relative z-10 section-container text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6 inline-flex">Get In Touch</span>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Let's Build <span className="gradient-text">Energy-Generating</span><br />Spaces Together.
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              Tell us about your space and foot traffic. We'll come back with a tailored energy solution and ROI projection within 48 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Calculator */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-12 text-center rounded-3xl" style={{ border: '1px solid rgba(0,255,136,0.3)' }}
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-electric/20 flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-electric" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-white mb-3">Message Received!</h3>
                  <p className="text-white/60">Our team will reach out within 48 hours with a personalised energy proposal.</p>
                </motion.div>
              ) : (
                <div className="glass-card p-8 rounded-3xl">
                  <h2 className="font-display font-bold text-2xl text-white mb-7">Tell us about your project</h2>
                  <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm text-white/60 mb-2">Full Name *</label>
                        <input
                          required id="name" name="name" type="text"
                          placeholder="Dr. Riya Sharma"
                          value={form.name} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="org" className="block text-sm text-white/60 mb-2">Organisation *</label>
                        <input
                          required id="org" name="org" type="text"
                          placeholder="BBMP / Inorbit Mall / etc."
                          value={form.org} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm text-white/60 mb-2">Email *</label>
                        <input
                          required id="email" name="email" type="email"
                          placeholder="you@organisation.com"
                          value={form.email} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm text-white/60 mb-2">Phone</label>
                        <input
                          id="phone" name="phone" type="tel"
                          placeholder="+91 98765 43210"
                          value={form.phone} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="projectType" className="block text-sm text-white/60 mb-2">Project Type *</label>
                        <select
                          required id="projectType" name="projectType"
                          value={form.projectType} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all appearance-none"
                        >
                          <option value="" className="bg-navy-800">Select project type</option>
                          {projectTypes.map((t) => (
                            <option key={t} value={t} className="bg-navy-800">{t}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="traffic" className="block text-sm text-white/60 mb-2">Estimated Daily Foot Traffic</label>
                        <select
                          id="traffic" name="traffic"
                          value={form.traffic} onChange={handleChange}
                          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all appearance-none"
                        >
                          <option value="" className="bg-navy-800">Approximate steps/day</option>
                          <option value="under-5k" className="bg-navy-800">Under 5,000</option>
                          <option value="5k-20k" className="bg-navy-800">5,000 – 20,000</option>
                          <option value="20k-100k" className="bg-navy-800">20,000 – 100,000</option>
                          <option value="100k-500k" className="bg-navy-800">100,000 – 500,000</option>
                          <option value="500k+" className="bg-navy-800">500,000+</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm text-white/60 mb-2">Tell us about your project</label>
                      <textarea
                        id="message" name="message" rows={5}
                        placeholder="Describe your space, goals, timeline, and any specific requirements..."
                        value={form.message} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 text-sm transition-all resize-none"
                      />
                    </div>
                    <button type="submit" id="contact-submit" className="btn-primary w-full justify-center text-base py-4">
                      Send Message <ArrowRight className="w-5 h-5" />
                    </button>
                    <p className="text-center text-xs text-white/30">
                      We'll respond within 48 hours with a custom energy proposal.
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar — 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              {/* Impact Calculator */}
              <ImpactCalculator />

              {/* Contact info chips */}
              <div className="grid gap-3">
                {[
                  { icon: MapPin, label: 'Head Office', val: 'Bengaluru, Karnataka, India' },
                  { icon: MessageSquare, label: 'Email', val: 'hello@highstep.energy' },
                  { icon: Users, label: 'Response Time', val: 'Within 48 hours' },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="glass-card p-4 flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-electric/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-electric" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs">{label}</div>
                      <div className="text-white text-sm font-medium">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
