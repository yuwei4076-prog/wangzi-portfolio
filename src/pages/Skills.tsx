import { motion } from 'framer-motion';
import { Camera, MonitorPlay } from 'lucide-react';

const skills = [
  {
    category: "Cinematography",
    icon: <Camera className="w-6 h-6" />,
    items: [
      "Sony Cameras (FX3)",
      "Handheld & Gimbal Operation",
      "Basic Lighting Setup",
      "Atmosphere Creation"
    ]
  },
  {
    category: "Post-production",
    icon: <MonitorPlay className="w-6 h-6" />,
    items: [
      "DaVinci Resolve (Editing / Color Grading)",
      "Premiere Pro (Basic Editing)",
      "Basic Audio Processing (Audition / Resolve)"
    ]
  }
];

export default function Skills() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <h2 className="text-4xl font-bold tracking-tighter border-b border-white/10 pb-6">Skills</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-neutral-900/50 border border-white/5 p-8 rounded-xl hover:border-white/20 transition-colors duration-300"
            >
              <div className="flex items-center gap-4 mb-6 text-white">
                <div className="p-3 bg-white/5 rounded-lg">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold tracking-wide">{skill.category}</h3>
              </div>
              
              <ul className="space-y-4">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-400">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
