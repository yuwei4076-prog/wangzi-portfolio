import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { exercisesData } from '../data/exercisesData';

export default function ExerciseDetail() {
  const { id } = useParams<{ id: string }>();
  const exercise = exercisesData.find(ex => ex.id === Number(id));

  if (!exercise) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl text-neutral-400">Exercise not found</h2>
        <Link to="/exercises" className="text-white hover:underline mt-4 inline-block">
          ← Back to Exercises
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <Link 
          to="/exercises" 
          className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Exercises
        </Link>

        <h1 className="text-4xl font-bold tracking-tighter">{exercise.title}</h1>
        
        <p className="text-xl text-neutral-300">{exercise.description}</p>

        {/* Video Player */}
        <div className="aspect-video bg-neutral-900 rounded-lg border border-white/5 overflow-hidden">
          {exercise.videoUrl ? (
            <iframe
              src={exercise.videoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={exercise.title}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-600">
              <div className="text-center space-y-2">
                <p className="text-sm uppercase tracking-widest">Video Placeholder</p>
                <p className="text-xs">Add your video URL to display content</p>
              </div>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="bg-neutral-900/30 border border-white/5 p-8 rounded-lg">
          <h3 className="text-xl font-bold mb-4">About This Exercise</h3>
          <div className="text-neutral-300 leading-relaxed whitespace-pre-line">
            {exercise.details}
          </div>
        </div>

        {/* Images Section */}
        {exercise.images && exercise.images.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tighter">Analysis Images</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {exercise.images.map((img, index) => (
                <div key={index} className="rounded-lg overflow-hidden border border-white/5 bg-neutral-900">
                  <img 
                    src={img} 
                    alt={`${exercise.title} analysis ${index + 1}`} 
                    className="w-full h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
