import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { exercisesData } from '../data/exercisesData';
import { ChevronRight } from 'lucide-react';

export default function Exercises() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <h2 className="text-4xl font-bold tracking-tighter border-b border-white/10 pb-6">Exercises</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercisesData.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Link
                to={`/exercises/${exercise.id}`}
                className="block bg-neutral-900/30 border border-white/5 p-6 rounded-lg hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300 group h-full"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-mono text-neutral-600">#{exercise.id.toString().padStart(2, '0')}</span>
                  <ChevronRight className="w-5 h-5 text-neutral-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neutral-300 transition-colors">{exercise.title}</h3>
                <p className="text-neutral-400 text-sm">{exercise.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
