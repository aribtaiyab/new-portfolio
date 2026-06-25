import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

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

export function Contact() {
  return (
    <section id="contact" className="py-32 relative border-t border-white/5 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-secondary max-w-2xl mx-auto text-balance">
              Feel free to reach out if you're looking for a developer, have a question, or just want to connect.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-xl font-serif text-primary mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <a href="#" className="block text-secondary hover:text-accent-gold transition-colors text-sm">
                    [YOUR EMAIL]
                  </a>
                  <a href="#" className="block text-secondary hover:text-accent-gold transition-colors text-sm">
                    [YOUR LINKEDIN]
                  </a>
                  <a href="#" className="block text-secondary hover:text-accent-gold transition-colors text-sm">
                    [YOUR GITHUB]
                  </a>
                  <a href="#" className="block text-secondary hover:text-accent-gold transition-colors text-sm">
                    [YOUR INSTAGRAM]
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.form
              variants={itemVariants}
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-medium text-secondary uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-surface border border-white/5 p-4 rounded-sm text-primary text-sm focus:outline-none focus:border-accent-gold/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-medium text-secondary uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-surface border border-white/5 p-4 rounded-sm text-primary text-sm focus:outline-none focus:border-accent-gold/50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-medium text-secondary uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full bg-surface border border-white/5 p-4 rounded-sm text-primary text-sm focus:outline-none focus:border-accent-gold/50 transition-colors"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-medium text-secondary uppercase tracking-wider">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-surface border border-white/5 p-4 rounded-sm text-primary text-sm focus:outline-none focus:border-accent-gold/50 transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="group flex items-center gap-2 bg-primary text-background px-8 py-4 rounded-sm font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] w-full justify-center"
              >
                Send Message
                <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
