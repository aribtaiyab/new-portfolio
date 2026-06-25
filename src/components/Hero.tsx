import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } },
};

const animatedText = [
  "Computer Science Engineering Student",
  "Frontend Developer",
  "React Developer",
  "Problem Solver"
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle particle background (simulated with CSS gradients for clean look) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/[0.02] via-background to-background pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Side */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p variants={itemVariants} className="text-accent-gold text-sm tracking-[0.2em] mb-4 uppercase font-medium">
            Hello, I'm
          </motion.p>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-serif text-primary mb-6 leading-tight">
            Arib Taiyab
          </motion.h1>

          <motion.div variants={itemVariants} className="h-8 md:h-10 mb-6 overflow-hidden relative">
            <motion.div
              animate={{ y: [0, -40, -80, -120, -160, 0] }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="flex flex-col gap-2 md:gap-4 absolute w-full"
            >
              {animatedText.map((text, i) => (
                <span key={i} className="text-xl md:text-2xl text-secondary h-8 md:h-10 flex items-center">
                  {text}
                </span>
              ))}
              <span className="text-xl md:text-2xl text-secondary h-8 md:h-10 flex items-center">
                {animatedText[0]}
              </span>
            </motion.div>
          </motion.div>

          <motion.p variants={itemVariants} className="text-secondary text-base md:text-lg leading-relaxed mb-10 max-w-lg text-balance">
            Passionate about building modern web experiences and continuously improving as a developer. Focused on creating clean, responsive, and impactful digital products.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-sm font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View Projects
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="group flex items-center gap-2 border border-white/10 bg-surface/50 hover:bg-surface px-6 py-3 rounded-sm font-medium text-primary transition-all hover:border-accent-gold/50"
            >
              Download Resume
              <Download size={18} className="text-secondary group-hover:text-accent-gold transition-colors" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            {/* Subtle golden halo glow */}
            <div className="absolute inset-0 bg-accent-gold/10 rounded-full blur-3xl" />

            <div className="absolute inset-4 rounded-full border border-white/5 bg-cards overflow-hidden flex items-center justify-center p-2 relative z-10">
              <div className="w-full h-full rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden relative">
                 {/* Placeholder for image */}
                 <span className="text-secondary/50 font-serif text-sm tracking-widest absolute">IMAGE PLACEHOLDER</span>
                 {/* Optional: Add actual img tag here when available */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-surface to-cards opacity-50 mix-blend-overlay" />
              </div>
            </div>

            {/* Decorative orbit ring */}
            <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 rounded-full border border-dashed border-white/10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
