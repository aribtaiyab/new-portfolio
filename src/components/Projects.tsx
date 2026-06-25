import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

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

const projects = [
  {
    title: "Currency Calculator",
    description: "Currency conversion application with clean interface and real-time calculations.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Amazon Clone",
    description: "Responsive Amazon-inspired e-commerce interface.",
    tech: ["HTML", "CSS"]
  },
  {
    title: "Stone Paper Scissors Game",
    description: "Interactive browser-based game with score tracking.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Python Calculator",
    description: "Desktop calculator application built using Python GUI.",
    tech: ["Python", "Tkinter"]
  },
  {
    title: "Google Clone",
    description: "Modern Google homepage recreation with responsive design.",
    tech: ["HTML", "Tailwind CSS"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative border-t border-white/5 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif text-primary mb-16 flex items-center gap-4">
            Featured Projects
            <div className="h-[1px] flex-grow bg-white/10" />
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group flex flex-col bg-cards border border-white/5 rounded-sm overflow-hidden hover:border-white/10 transition-colors"
              >
                {/* Image Placeholder */}
                <div className="aspect-video bg-surface relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                  <div className="absolute inset-0 bg-background/50 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                  <span className="text-secondary/30 font-serif text-xs tracking-widest relative z-10">PROJECT IMAGE</span>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-serif text-primary mb-3 group-hover:text-accent-gold transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-secondary text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="text-xs font-medium px-2 py-1 bg-surface border border-white/5 rounded-sm text-secondary">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <a href="#" className="text-secondary hover:text-primary transition-colors">
                      <Github size={20} />
                    </a>
                    <a href="#" className="text-secondary hover:text-primary transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
