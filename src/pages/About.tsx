import { motion } from 'framer-motion';
import portraitImage from '/Asserts/post.jpg';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <h2 className="text-4xl font-bold tracking-tighter border-b border-white/10 pb-6">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-lg text-neutral-300 leading-relaxed font-light">
            <p>
              I am a filmmaker from <span className="text-white font-medium">UNSW</span> specializing in narrative storytelling and atmospheric cinematography.
            </p>
            <p>
              Skilled in shooting with Sony cameras and editing in DaVinci Resolve, I focus on combining visual tone, pacing, and emotional expression in my work.
            </p>
            <p>
              Through my lens, I aim to capture subtle human emotions and create immersive visual experiences that connect with the audience.
            </p>
          </div>
          
          {/* Portrait Image */}
          <div className="aspect-[3/4] bg-neutral-900 rounded-lg border border-white/5 overflow-hidden">
            <img 
              src={portraitImage} 
              alt="Wang Zi Portrait" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
