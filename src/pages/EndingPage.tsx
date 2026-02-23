import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Heart, Sparkles } from 'lucide-react';

const EndingPage = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = () => {
    setShowConfetti(true);
    setAnswered(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={true}
          numberOfPieces={300}
          colors={['#EC4899', '#F472B6', '#FB7185', '#FCA5A5', '#FBBF24', '#A78BFA']}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-rose-400 to-purple-500 opacity-60" />

      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          <Sparkles className="text-yellow-200" size={30} />
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-2xl">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Heart
                  size={100}
                  className="text-white mx-auto mb-8 drop-shadow-2xl"
                  fill="currentColor"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                Will you forgive me?
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl md:text-3xl text-white mb-12 drop-shadow-md"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                And will you always love me?
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAnswer}
                  className="bg-white text-pink-600 px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-white/50 transition-all duration-300 w-full sm:w-auto"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Yes, I love you 💖
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAnswer}
                  className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-pink-400 transition-all duration-300 w-full sm:w-auto"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Absolutely Yes 💘
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Heart
                  size={120}
                  className="text-white mx-auto mb-8 drop-shadow-2xl"
                  fill="currentColor"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                You just made me the happiest person alive!
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
              >
                <p
                  className="text-xl md:text-2xl text-white leading-relaxed"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Thank you for forgiving me, my love. I promise to cherish you, love you, and make you smile every single day. You are my everything, and I will never stop showing you how much you mean to me.
                </p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-3xl md:text-4xl text-white mt-8 font-bold"
                  style={{ fontFamily: 'Dancing Script, cursive' }}
                >
                  I love you forever and always, Riya! ❤️
                </motion.p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
                className="mt-8 flex justify-center gap-4"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    <Heart size={30} className="text-white" fill="currentColor" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EndingPage;
