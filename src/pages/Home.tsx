import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-black to-black opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-8 max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
          王子 <span className="text-neutral-500 font-light">|</span> Wang Zi
        </h1>
        
        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl text-neutral-400 tracking-widest uppercase">
            Portfolio / Personal Works
          </h2>
          <h3 className="text-lg md:text-xl text-neutral-500 tracking-widest uppercase">
            Filmmaker / Cinematographer
          </h3>
        </div>

        <div className="w-16 h-[1px] bg-white/20 mx-auto my-8" />

        <p className="text-xl md:text-2xl text-neutral-300 font-light max-w-2xl mx-auto leading-relaxed">
          "Story-driven filmmaker focusing on visual storytelling and emotional atmosphere."
        </p>

        <div className="pt-8">
          <Link 
            to="/contact"
            className="inline-block px-8 py-3 border border-white/20 rounded-full text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
          >
            GET IN TOUCH
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
