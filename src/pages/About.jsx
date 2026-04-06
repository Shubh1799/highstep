import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Target, Users, Lightbulb, Leaf, Globe, ArrowRight, Zap } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const teamMembers = [
  { name: 'Dr. Anika Sharma', role: 'Co-Founder & CEO', bg: 'from-blue-500 to-blue-700', initials: 'AS', bio: 'Former IIT Bombay researcher in piezoelectric materials. 12 years in clean-tech.' },
  { name: 'Rahul Menon', role: 'Co-Founder & CTO', bg: 'from-electric-700 to-electric-600', initials: 'RM', bio: 'Ex-ISRO embedded systems engineer. Built IoT platforms for 3 smart city projects.' },
  { name: 'Priya Nair', role: 'Head of Design & Urban Planning', bg: 'from-purple-600 to-purple-800', initials: 'PN', bio: 'Urban designer previously at Arup. Specialises in human-centred public infrastructure.' },
  { name: 'Vikram Joshi', role: 'Head of Business Development', bg: 'from-orange-500 to-orange-700', initials: 'VJ', bio: 'Built partnerships with 50+ city governments across India and Southeast Asia.' },
  { name: 'Sneha Reddy', role: 'Lead Hardware Engineer', bg: 'from-cyan-500 to-cyan-700', initials: 'SR', bio: 'Materials engineer with 8 patents in energy harvesting composites.' },
  { name: 'Arpit Kumar', role: 'Head of Data & Analytics', bg: 'from-pink-500 to-pink-700', initials: 'AK', bio: 'Ex-Google data scientist. Built the HighStep energy intelligence platform from scratch.' },
];

const milestones = [
  { year: '2019', title: 'The Idea', desc: 'Founded in a Bengaluru garage after a visit to a crowded metro station — "what if all this movement could power the lights?"' },
  { year: '2020', title: 'First Prototype', desc: 'First working tile prototype generates 4.2J per step in lab conditions. Seed funding secured from Climate Angels Fund.' },
  { year: '2021', title: 'First Pilot', desc: '200 sqm pilot installation at IIT Bombay campus. 8 months of live data validates commercial viability.' },
  { year: '2022', title: 'Series A', desc: '₹18 Cr Series A. First commercial installation at Phoenix Marketcity, Bengaluru. First international patent granted.' },
  { year: '2023', title: 'Scale-Up', desc: 'Installations in 12 Indian cities. Partnership with L&T for large-scale infrastructure projects. ISO certification achieved.' },
  { year: '2024', title: 'Global', desc: 'First international installations in Singapore and Dubai. 120+ deployments. 2.8 MWh generated globally. Series B underway.' },
];

const values = [
  { icon: Target, title: 'Mission', desc: 'Decarbonize cities through human-powered microgeneration — making energy generation a natural byproduct of everyday movement.' },
  { icon: Globe, title: 'Vision', desc: 'A world where infrastructure produces energy instead of only consuming it. Every floor, every step, a node in a clean energy grid.' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,255,136,0.07)_0%,transparent_60%)]" />
        <div className="relative z-10 section-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="badge mb-6 inline-flex">Our Story</span>
              <h1 className="font-display font-black text-5xl md:text-6xl mb-8 leading-tight">
                We Started With a<br /><span className="gradient-text">Simple Question</span>
              </h1>
              <p className="text-white/60 text-xl leading-relaxed italic border-l-2 border-electric/40 pl-6 text-left">
                "What if movement could power the places we move through every day?"
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display font-black text-3xl md:text-4xl mb-6">
                Built from Curiosity,<br /><span className="gradient-text">Driven by Purpose</span>
              </h2>
              <div className="space-y-4 text-white/65 leading-relaxed">
                <p>
                  It started at Bengaluru's Majestic metro station in 2019. Dr. Anika Sharma watched thousands of commuters pass through the turnstiles and thought: every one of those footsteps is a tiny engine. Wasted. Every day. Everywhere.
                </p>
                <p>
                  She called her friend Rahul Menon, an embedded systems engineer at ISRO who'd spent years making sensors work in impossible environments. Three months later, they had a prototype tile on a workbench in Koramangala that could light an LED.
                </p>
                <p>
                  Five years later, HighStep has 120+ installations across India and internationally, has generated over 2.8 million kWh of clean electricity, and employs 80 engineers, urban planners, and clean-tech innovators on a single mission: make the places people walk produce the energy those places need.
                </p>
                <p>
                  We are <span className="text-electric font-semibold">not just an energy company</span>. We are re-imagining what infrastructure means. Infrastructure that breathes. That gives back. That gets better the more people use it.
                </p>
              </div>
            </motion.div>

            {/* Mission / Vision cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="glass-card p-7 glow-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-electric" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white">{title}</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">{desc}</p>
                </div>
              ))}

              {/* Quick stats */}
              <div className="glass-card p-7">
                <h3 className="font-display font-bold text-white mb-5">By the Numbers</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: '120+', label: 'Installations' },
                    { val: '2.8M', label: 'kWh generated' },
                    { val: '80+', label: 'Team members' },
                    { val: '47', label: 'Patents held' },
                  ].map(({ val, label }) => (
                    <div key={label} className="text-center p-3 rounded-xl bg-white/5">
                      <div className="font-display font-black text-2xl text-electric">{val}</div>
                      <div className="text-white/45 text-xs mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-navy-900/40">
        <div className="section-container">
          <SectionHeader
            badge="Milestones"
            title="From Garage to ||Global||"
            subtitle="Five years of building the future of urban energy."
          />
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-electric/60 via-electric/20 to-transparent hidden md:block" />

            <div className="space-y-8">
              {milestones.map(({ year, title, desc }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative flex md:items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className="flex-1 glass-card p-5">
                    <div className="font-display font-black text-sm text-electric mb-1">{year}</div>
                    <h4 className="font-display font-bold text-white text-lg mb-2">{title}</h4>
                    <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                  </div>

                  {/* Center dot */}
                  <div className="relative hidden md:flex items-center justify-center shrink-0 z-10">
                    <div className="w-4 h-4 rounded-full bg-electric shadow-glow-green" />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            badge="The Team"
            title="Engineers, Urbanists, ||Innovators||"
            subtitle="80 people working on a single belief: infrastructure should give back."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map(({ name, role, bg, initials, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${bg} flex items-center justify-center text-white text-xl font-bold font-display mb-4`}>
                  {initials}
                </div>
                <h4 className="font-display font-bold text-white mb-1">{name}</h4>
                <div className="text-electric text-xs font-semibold mb-3">{role}</div>
                <p className="text-white/50 text-sm">{bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy-900/40">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl md:text-4xl mb-4">
            Join us in <span className="gradient-text">building the future</span>
          </h2>
          <p className="text-white/55 mb-8">Whether as a partner, investor, or team member — there's a place for you in the HighStep story.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-base px-8 py-4">
              Partner With Us <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-secondary text-base px-8 py-4">
              Careers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
