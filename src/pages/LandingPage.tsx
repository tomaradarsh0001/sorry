import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LandingPageProps {
  onNext: () => void;
}

const LandingPage = ({ onNext }: LandingPageProps) => {
  const hearts = Array.from({ length: 15 }, (_, i) => i);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-300 via-purple-300 to-pink-400">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-rose-300 to-purple-400 opacity-70 animate-pulse" />

      {hearts.map((heart) => (
        <motion.div
          key={heart}
          className="absolute text-pink-500 opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart size={20 + Math.random() * 30} fill="currentColor" />
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-md">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8"
        >
          <Heart size={80} className="text-pink-600 mx-auto mb-6 drop-shadow-lg" fill="currentColor" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg"
          style={{ fontFamily: 'Dancing Script, cursive' }}
        >
          Hey Beautiful...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-xl md:text-2xl text-white mb-8 drop-shadow-md"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Someone has something very special for you...
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="bg-white text-pink-600 px-8 py-4 rounded-full text-lg md:text-xl font-semibold shadow-2xl hover:shadow-pink-300 transition-all duration-300"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Click Here Anushka ❤️
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="mt-6 text-white text-sm"
        >
          Tap to continue...
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
