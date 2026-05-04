import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center px-6 md:px-12 overflow-hidden bg-bg">
      {/* Background visual element */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_70%)] opacity-20" />
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover grayscale"
          poster="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-circuit-board-rendering-in-3d-4467-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col"
        >
          <span className="text-accent text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-4 bg-accent/10 px-3 py-1 rounded-full w-fit">
            Creative Production House
          </span>
          <h1 className="text-[12vw] md:text-[10vw] font-bold leading-[0.85] uppercase tracking-tighter">
            CRAFTING
            <br />
            <span className="text-accent">MOTION</span>
          </h1>
          <h1 className="text-[12vw] md:text-[10vw] font-bold leading-[0.85] uppercase tracking-tighter">
            STORIES
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <p className="max-w-md text-text-dim text-lg md:text-xl font-medium leading-relaxed">
            We blend aesthetic precision with functional clarity to create high-impact visual experiences for global brands.
          </p>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 group cursor-pointer bg-card border border-border p-4 pr-8 rounded-2xl hover:border-accent transition-colors shadow-2xl"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
              <ArrowDownRight />
            </div>
            <span className="text-sm uppercase tracking-widest font-bold">Explore Our Work</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative vertical rail */}
      <div className="absolute right-0 bottom-12 hidden lg:flex flex-col items-center gap-8 px-8 border-r border-border">
        <span className="[writing-mode:vertical-rl] text-[10px] uppercase tracking-widest text-text-dim font-bold">
          Scroll to view
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
};
