import { motion } from 'framer-motion';
import ClockWidget from '../components/ClockWidget.jsx';

// Future API shape: { senderName: string, imageUrl: string, message: string, date: string }
export default function ConnectionScreen({ connection }) {
  return (
    <section className="relative grid h-full grid-cols-[1fr_0.72fr] items-center gap-16 px-16 py-14">
      {/* Ambient warm wash — mirrors to the right where the photo lives */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(232, 180, 160, 1) 0%, transparent 52%)',
        }}
      />

      {/* Left — clock */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <ClockWidget compact />
      </motion.div>

      {/* Right — moment */}
      <div className="ml-auto flex w-full max-w-md flex-col items-center">
        {/* Photo */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            aria-hidden
            className="absolute inset-0 scale-125 rounded-full blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(232,180,160,0.28) 0%, transparent 70%)' }}
          />
          <img
            src={connection.imageUrl}
            alt=""
            width={220}
            height={220}
            loading="eager"
            decoding="async"
            className="relative h-[220px] w-[220px] rounded-full object-cover shadow-glow-warm ring-1 ring-mirror-warm/20"
          />
        </motion.div>

        {/* Caption */}
        <motion.p
          className="mt-8 text-center text-2xl font-light leading-snug"
          style={{ color: '#f2ddd6' }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
        >
          {connection.senderName} Hey Baby, have a blessed day to day. Know that I'm thinking about you so much!
        </motion.p>
      </div>
    </section>
  );
}
