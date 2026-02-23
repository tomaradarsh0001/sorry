import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LoveLetterProps {
  onNext: () => void;
}

const LoveLetter = ({ onNext }: LoveLetterProps) => {
  const petals = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 py-12 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-300 via-pink-200 to-peach-200 opacity-60" />

      {petals.map((petal) => (
        <motion.div
          key={petal}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-5%`,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        >
          <div
            className="w-3 h-3 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full opacity-70"
            style={{
              filter: 'blur(0.5px)',
            }}
          />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-8"
        >
          <Heart size={60} className="text-rose-600 mx-auto mb-4" fill="currentColor" />
          <h1
            className="text-4xl md:text-5xl font-bold text-rose-700 mb-2"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            A Love Letter For You
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="bg-gradient-to-br from-white to-pink-50 rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-200"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="20" height="20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h20v20H0z" fill="%23ffffff" fill-opacity="0.1"/%3E%3C/svg%3E")',
          }}
        >
          <div className="space-y-6 text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-lg leading-relaxed"
            >
              My Dearest Riya, my sweet Anushka,
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="text-base leading-relaxed"
            >
              Every moment with you feels like a beautiful dream I never want to wake up from. You've brought so much light, love, and joy into my life that I can't imagine a single day without you.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="text-base leading-relaxed"
            >
              Your smile brightens my darkest days. Your laughter is the sweetest melody I've ever heard. Your presence makes everything better, and your love makes me want to be the best version of myself.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.5, duration: 0.8 }}
              className="text-base leading-relaxed"
            >
              I'm so sorry for hurting you. I know I made a mistake, and I hate myself for causing you pain. You deserve to be treated like the queen you are, with nothing but love, respect, and endless affection.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3, duration: 0.8 }}
              className="text-base leading-relaxed"
            >
              I promise to learn from this, to grow, and to never take your beautiful heart for granted. You are my everything, and I will spend every day showing you just how much you mean to me.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.5, duration: 0.8 }}
              className="text-lg leading-relaxed text-center mt-8"
            >
              I love you more than words can say, more than actions can show. You are my forever, my always.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 4, duration: 0.8 }}
              className="text-xl text-right mt-6 text-rose-600 font-semibold"
              style={{ fontFamily: 'Dancing Script, cursive' }}
            >
              Forever Yours,
              <br />
              Your Love ❤️
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 }}
          className="text-center mt-8"
        >
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-rose-400 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            See Our Memories 💕
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default LoveLetter;
