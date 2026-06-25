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

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "JavaScript"]
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "Tailwind CSS", "React"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 relative border-t border-white/5 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif text-primary mb-16 flex items-center gap-4">
            Technical Skills
            <div className="h-[1px] flex-grow bg-white/10" />
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-cards border border-white/5 p-8 rounded-sm group hover:border-white/10 transition-colors"
              >
                <h3 className="text-lg font-serif text-primary mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent-gold rounded-full" />
                  {category.title}
                </h3>

                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-3 group/skill">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover/skill:bg-accent-gold transition-colors" />
                      <span className="text-secondary font-medium group-hover/skill:text-primary transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
