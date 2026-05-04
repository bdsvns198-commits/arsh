import { motion } from "motion/react";
import { ArrowUpRight, Github, Instagram, Linkedin, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="contact" className="py-24 px-6 md:px-12 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="bento-card lg:col-span-1 flex flex-col justify-between min-h-[400px]">
            <div>
              <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">
                Start a Conversation
              </span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-8 leading-[0.85]">
                LET'S BUILD <br />
                <span className="text-accent">SOMETHING</span> <br />
                GREAT.
              </h2>
            </div>
            
            <a 
              href="mailto:hello@studiomotion.com"
              className="text-xl md:text-2xl font-bold hover:text-accent transition-colors flex items-center gap-4 group"
            >
              hello@studiomotion.com
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bento-card">
              <h4 className="text-[10px] uppercase tracking-widest text-text-dim font-bold mb-6">Socials</h4>
              <div className="space-y-4">
                {[
                  { icon: Instagram, name: "Instagram" },
                  { icon: Linkedin, name: "LinkedIn" },
                  { icon: Twitter, name: "Twitter" },
                  { icon: Github, name: "Github" }
                ].map((social) => (
                  <a key={social.name} href="#" className="flex items-center gap-2 hover:text-accent transition-colors text-xs uppercase tracking-widest font-bold">
                    <social.icon size={14} /> {social.name}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="bento-card flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-text-dim font-bold mb-6">Offices</h4>
                <p className="text-xs uppercase tracking-widest leading-loose font-bold">
                  London, UK<br />
                  New York, USA<br />
                  Tokyo, JP
                </p>
              </div>
              
              <button className="bento-btn mt-8 flex items-center justify-center gap-2">
                Get in Touch <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="bento-card !py-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] uppercase tracking-widest text-text-dim font-bold">
            © 2024 STUDIO MOTION. ALL RIGHTS RESERVED.
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-[10px] uppercase tracking-widest font-bold cursor-pointer text-accent"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to Top ↑
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
