import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  delay?: number;
}

export function ProjectCard({ title, category, image, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
      
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-2 block">
            {category}
          </span>
          <h3 className="text-xl font-bold text-white font-display">
            {title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}
