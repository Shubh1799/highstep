import { motion } from 'framer-motion';

/**
 * SectionHeader — animated heading with badge, title, subtitle
 */
export default function SectionHeader({ badge, title, subtitle, centered = true, light = false, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`${centered ? 'text-center' : ''} mb-16 ${className}`}
    >
      {badge && (
        <div className={`${centered ? 'flex justify-center' : ''} mb-4`}>
          <span className="badge">{badge}</span>
        </div>
      )}
      <h2
        className={`font-display font-black text-3xl md:text-4xl lg:text-5xl leading-tight mb-4 ${
          light ? 'text-white' : ''
        }`}
      >
        {typeof title === 'string'
          ? title.split('||').map((part, i) =>
              i % 2 === 0
                ? <span key={i}>{part}</span>
                : <span key={i} className="gradient-text">{part}</span>
            )
          : title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-white/60' : 'text-white/60'} leading-relaxed`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
