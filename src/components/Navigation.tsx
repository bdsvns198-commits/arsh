import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-bg/80 backdrop-blur-xl border-b border-border">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-xl font-bold tracking-tighter"
      >
        STUDIO<span className="text-accent">MOTION</span>
      </motion.div>

      <div className="hidden md:flex gap-8">
        {["Work", "Studio", "Contact"].map((item, i) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors"
          >
            {item}
          </motion.a>
        ))}
      </div>

      <button 
        className="md:hidden text-white" 
        onClick={() => setIsOpen(!isOpen)}
        id="menu-toggle"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-bg border-t border-border p-8 flex flex-col gap-6 md:hidden shadow-2xl"
        >
          {["Work", "Studio", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold uppercase tracking-widest hover:text-accent"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};
