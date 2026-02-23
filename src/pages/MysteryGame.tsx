import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface MysteryGameProps {
  onNext: () => void;
}

const MysteryGame = ({ onNext }: MysteryGameProps) => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const handleWrongClick = (message: string) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const wrongMessages = [
    'Hehe... try again jaan 😘',
    'Oops! Not this one baby 💕',
    'Almost! But not quite 😊',
  ];

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-rose-400 via-pink-300 to-orange-300">
      <div className="absolute inset-0 bg-gradient-to-br from-peach-400 via-pink-400 to-rose-300 opacity-60 animate-pulse" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Sparkles className="text-yellow-200" size={20} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            Before I say sorry...
          </h1>
          <p
            className="text-xl md:text-2xl text-white mb-12 drop-shadow-md"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            let's play a tiny love mystery 💌
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="space-y-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleWrongClick(wrongMessages[0])}
            className="w-full bg-white text-pink-600 px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Click Here
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Or Here
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleWrongClick(wrongMessages[1])}
            className="w-full bg-white text-pink-600 px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Maybe This One?
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-white text-sm"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Choose wisely, my love 💕
        </motion.p>
      </div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <div className="bg-white rounded-3xl px-8 py-6 shadow-2xl">
              <p
                className="text-2xl text-pink-600 font-bold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {popupMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MysteryGame;
