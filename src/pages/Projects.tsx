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
  {
    title: "3061 Week 2 - Tracking Practice",
    category: "Exercise",
    year: "2026",
    description: "Focused on improving camera movement and coordination, while also developing actors’ responsiveness and teamwork on set.",
    videoUrl: "https://www.youtube.com/embed/UGnFzjueRHs",
  },
  {
    title: "3061 Week 3 - Light and Shadow Practice",
    category: "Exercise",
    year: "2026",
    description: "Explored lighting techniques through indoor and outdoor setups, enhancing both acting performance and visual storytelling.",
    videoUrl: "https://www.youtube.com/embed/bk6a2hfYDno",
  },
  {
    title: "3061 Week 4 - Sound Practice",
    category: "Exercise",
    year: "2026",
    description: "Learned microphone use and sound recording in different environments, strengthening both technical skills and team collaboration.",
    videoUrl: "https://www.youtube.com/embed/02mhUN6FVR0",
  },
  {
    title: "3061 Week 5 - Coverage and Blocking",
    category: "Exercise",
    year: "2026",
    description: "Used shot composition and blocking to build tension and clearly convey narrative relationships within a scene.",
    videoUrl: "https://www.youtube.com/embed/Ff0CFwJ8Ohg",
  },
  {
    title: "3061 Week 7 - Mirror",
    category: "Mirror",
    year: "2026",
    description: "Practiced symmetrical composition and mirrored movement to improve spatial awareness and shooting precision.",
    videoUrl: "https://www.youtube.com/embed/sFV3HzfkjRs",
  },
  {
    title: "3061 Week 7 - Subtextual",
    category: "Subtextual",
    year: "2026",
    description: "Created a story without dialogue, focusing on visual storytelling and non-verbal communication.",
    videoUrl: "https://www.youtube.com/embed/RDwCrI-OW5g",
  },
   {
    title: "3061 Week 8 - The Convenience",
    category: "Subtextual",
    year: "2026",
    description: "Collaborated on filming a short narrative, improving coordination across roles and gaining practical production experience.",
    videoUrl: "https://www.youtube.com/embed/yIU7nx7eoz4",
  },
  {
    title: "3061 Assignment 1",
    category: "Assignment",
    year: "2026",
    description: "Major assignment project.",
    videoUrl: "https://www.youtube.com/embed/IlgLaBpWvfw",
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