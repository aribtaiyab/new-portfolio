import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any },
  },
};

const certificates = [
  "C Programming",
  "C++",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "React"
];

export function Certifications() {
  return (
    <section id="certificates" className="py-32 relative border-t border-white/5 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif text-primary mb-16 flex items-center gap-4">
            Certifications
            <div className="h-[1px] flex-grow bg-white/10" />
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {certificates.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group flex flex-col bg-cards border border-white/5 rounded-sm p-6 hover:border-white/10 transition-all hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full bg-surface border border-white/5 mb-6 flex items-center justify-center relative overflow-hidden rounded-sm">
                   <div className="absolute inset-0 bg-gradient-to-tr from-surface to-cards opacity-50" />
                   <span className="text-secondary/30 font-serif text-[10px] tracking-widest relative z-10 text-center px-2">CERTIFICATE<br/>IMAGE</span>
                </div>

                <h3 className="text-base font-serif text-primary mb-2 group-hover:text-accent-gold transition-colors">
                  {cert}
                </h3>

                <p className="text-xs text-secondary mb-4 uppercase tracking-wider">
                  Organization Name
                </p>

                <a href="#" className="mt-auto inline-flex items-center gap-2 text-xs font-medium text-secondary group-hover:text-primary transition-colors w-fit">
                  View Certificate
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
