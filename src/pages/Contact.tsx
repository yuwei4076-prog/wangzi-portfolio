import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 min-h-[60vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Get In Touch</h2>
        
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
          I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>

        <div className="inline-flex items-center gap-4 px-8 py-6 bg-neutral-900 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 group">
          <div className="p-3 bg-white/5 rounded-full group-hover:bg-white/10 transition-colors">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Email Me</p>
            <a 
              href="mailto:a565276945@163.com" 
              className="text-xl md:text-2xl font-medium text-white hover:text-neutral-300 transition-colors"
            >
              a565276945@163.com
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
