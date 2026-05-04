import { motion } from "motion/react";

export const AboutSection = () => {
  return (
    <section id="studio" className="py-24 px-6 md:px-12 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bento-card"
          >
            <div className="flex items-center gap-2 mb-8 uppercase text-[10px] tracking-widest font-bold text-accent">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Studio Status: Available
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-8 leading-tight">
              PUSHING THE <br />
              <span className="text-accent underline decoration-border decoration-4 underline-offset-8">BOUNDARIES</span> OF <br />
              PIXELS & EMOTION.
            </h2>
            <div className="space-y-6 text-text-dim text-lg font-medium max-w-xl">
              <p>
                Studio Motion is a London-based creative studio specializing in motion design, 3D animation, and digital experiences.
              </p>
              <p>
                Our process is collaborative, technical, and artistic. We work with brands that demand excellence in visual storytelling.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <h4 className="text-xs font-bold uppercase text-accent tracking-widest mb-4">Capabilities</h4>
                <div className="flex flex-wrap gap-2">
                  {["Production", "3D Animation", "VFX", "Art Direction"].map(tag => (
                    <span key={tag} className="text-[10px] bg-border px-2 py-1 rounded-md uppercase font-bold text-text-dim">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-accent tracking-widest mb-4">Awards</h4>
                <div className="flex flex-wrap gap-2">
                  {["Cannes", "D&AD", "Webby", "Vimeo"].map(tag => (
                    <span key={tag} className="text-[10px] bg-border px-2 py-1 rounded-md uppercase font-bold text-text-dim">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bento-card overflow-hidden !p-0 h-[300px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070" 
                alt="Studio atmosphere" 
                className="w-full h-full object-cover grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bento-card flex flex-col justify-between"
            >
              <div>
                <div className="text-5xl font-bold text-accent mb-2">08+</div>
                <div className="text-xs uppercase tracking-widest text-text-dim font-bold">Years Experience</div>
              </div>
              <div className="mt-8">
                <div className="text-5xl font-bold text-accent mb-2">42</div>
                <div className="text-xs uppercase tracking-widest text-text-dim font-bold">Projects Shipped</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
