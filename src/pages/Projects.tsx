import { motion } from "framer-motion";

const projects = [
  {
    title: "Burning",
    category: "Short Film",
    year: "2024",
    description: "A cinematic exploration of atmosphere and emotion.",
    videoUrl: "https://www.youtube.com/embed/QAkq9Idi35k",
  },
  {
    title: "Timeline",
    category: "Nature Cinematography",
    year: "2024",
    description: "A visual journey through the raw beauty of the natural world.",
    videoUrl: "https://www.youtube.com/embed/nxvgbznKkI0",
  },
  
];

export default function Projects() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <h2 className="text-4xl font-bold tracking-tighter border-b border-white/10 pb-6">
          Projects
        </h2>

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="aspect-video bg-neutral-900 rounded-lg border border-white/5 overflow-hidden">
              <iframe
                src={project.videoUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={project.title}
              />
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="text-neutral-500 mt-1">{project.category}</p>
                <p className="text-neutral-400 mt-3">{project.description}</p>
              </div>
              <span className="text-sm text-neutral-600 font-mono">
                {project.year}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}