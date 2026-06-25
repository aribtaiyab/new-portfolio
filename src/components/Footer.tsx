export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5 py-12">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-serif font-bold tracking-wider mb-2">
            ARIB<span className="text-accent-gold">.</span>
          </h2>
          <p className="text-secondary text-sm">
            Designed and Developed by Arib Taiyab
          </p>
        </div>

        <div className="flex gap-6 text-sm font-medium text-secondary">
          <a href="#" className="hover:text-accent-gold transition-colors">GitHub</a>
          <a href="#" className="hover:text-accent-gold transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-accent-gold transition-colors">Instagram</a>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-8 text-center md:text-left">
         <p className="text-xs text-secondary/50">
           &copy; {new Date().getFullYear()} Arib Taiyab. All rights reserved.
         </p>
      </div>
    </footer>
  );
}
