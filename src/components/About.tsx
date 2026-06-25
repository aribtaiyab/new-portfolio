import { motion } from 'framer-motion';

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

const infoCards = [
  "CSE Student",
  "Frontend Developer",
  "React Developer",
  "Hackathon Enthusiast",
  "Problem Solver",
  "Builder"
];

export function About() {
  return (
    <section id="about" className="py-32 relative border-t border-white/5 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif text-primary mb-12 flex items-center gap-4">
            About Me
            <div className="h-[1px] flex-grow bg-white/10" />
          </motion.h2>

          <div className="grid md:grid-cols-[1fr_300px] gap-12 items-start">
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-secondary text-lg leading-relaxed text-balance">
                I am a Computer Science Engineering student passionate about web development and software engineering. I enjoy building responsive applications, learning modern technologies, and transforming ideas into practical digital solutions.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6">
                {infoCards.map((card, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="bg-cards border border-white/5 p-4 rounded-sm flex items-center justify-center text-center group hover:border-accent-gold/30 transition-colors"
                  >
                    <span className="text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                      {card}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative aspect-[3/4] w-full max-w-[300px] mx-auto hidden md:block">
               {/* Accent Background */}
               <div className="absolute inset-0 bg-surface border border-white/5 translate-x-4 translate-y-4 rounded-sm" />

               {/* Main Image Container */}
               <div className="absolute inset-0 bg-cards border border-white/10 p-2 rounded-sm overflow-hidden flex items-center justify-center z-10 group relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 <span className="text-secondary/30 font-serif text-sm tracking-widest absolute z-0">PROFILE IMAGE</span>
                 {/* Place actual img tag here */}
               </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
