import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    category: "Motion Graphics",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2070",
    size: "large"
  },
  {
    id: 2,
    title: "Nike Air Max",
    category: "3D Visuals",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2070",
    size: "small"
  },
  {
    id: 3,
    title: "Tesla Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1617704548623-3d03b3cc4293?auto=format&fit=crop&q=80&w=2070",
    size: "small"
  },
  {
    id: 4,
    title: "Digital Horizon",
    category: "VFX",
    image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=2070",
    size: "large"
  },
  {
    id: 5,
    title: "Prada AW24",
    category: "Creative Direction",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070",
    size: "small"
  },
  {
    id: 6,
    title: "Future Cities",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=2070",
    size: "small"
  }
];

export const WorkSection = () => {
  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
            SELECTED<br /><span className="text-accent">WORKS</span>
          </h2>
          <p className="max-w-[200px] text-xs uppercase tracking-widest text-text-dim font-bold mb-2">
            A curation of our recent projects in motion and 3D design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group bento-card min-h-[300px] flex flex-col justify-between ${
                project.size === "large" ? "lg:col-span-2" : "col-span-1"
              }`}
            >
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-accent text-[10px] font-bold text-white px-2 py-1 rounded-md uppercase tracking-wider">
                  {project.category}
                </div>
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-bold uppercase">
                    {project.title}
                  </h3>
                  <p className="text-sm text-text-dim mt-1">Featured Case Study</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-border flex items-center justify-center group-hover:bg-accent transition-colors">
                  <ArrowDownRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
