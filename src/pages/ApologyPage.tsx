import { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import img1 from '../images/image3.jpeg';
import img2 from '../images/image5.jpeg';
import img3 from '../images/image6.jpeg';

const images = [img1, img2, img3];


interface ApologyPageProps {
  onNext: () => void;
}

const ApologyPage = ({ onNext }: ApologyPageProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  // const images = [
  //   'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   'https://images.pexels.com/photos/1024970/pexels-photo-1024970.jpeg?auto=compress&cs=tinysrgb&w=800',
  // ];
  const images = [img1, img2, img3];


  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  setTimeout(() => setShowMessage(true), 2000);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-purple-300 via-pink-300 to-rose-300 py-12 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-lavender-300 via-pink-200 to-peach-300 opacity-50" />

      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart size={30} fill="currentColor" />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl w-full">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-8 drop-shadow-lg"
          style={{ fontFamily: 'Dancing Script, cursive' }}
        >
          My Dearest Riya...
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative mb-8 mx-auto max-w-md"
        >
          <div className="relative bg-white p-4 rounded-2xl shadow-2xl transform rotate-1">
            <img
              src={images[currentImage]}
              alt="Our memories"
              className="w-full h-80 object-cover rounded-lg"
            />
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full ${idx === currentImage ? 'bg-pink-600' : 'bg-white'
                    }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition"
          >
            <ChevronLeft className="text-pink-600" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition"
          >
            <ChevronRight className="text-pink-600" />
          </button>
        </motion.div>

        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-8"
          >
            <TypeAnimation
              sequence={[
                'My love, my beautiful Anushka...',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.\n\nYou mean everything to me, and seeing you upset breaks my heart into a million pieces.',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.\n\nYou mean everything to me, and seeing you upset breaks my heart into a million pieces.\n\nYou are my sunshine, my happiness, my reason to smile every single day.',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.\n\nYou mean everything to me, and seeing you upset breaks my heart into a million pieces.\n\nYou are my sunshine, my happiness, my reason to smile every single day.\n\nI never want to be the cause of your tears. You deserve all the love, care, and happiness in the world.',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.\n\nYou mean everything to me, and seeing you upset breaks my heart into a million pieces.\n\nYou are my sunshine, my happiness, my reason to smile every single day.\n\nI never want to be the cause of your tears. You deserve all the love, care, and happiness in the world.\n\nPlease forgive me, jaan. I promise to do better, to love you more deeply, and to cherish every moment with you.',
                1000,
                'My love, my beautiful Anushka...\n\nI know I hurt you, and I am so deeply sorry.\n\nYou mean everything to me, and seeing you upset breaks my heart into a million pieces.\n\nYou are my sunshine, my happiness, my reason to smile every single day.\n\nI never want to be the cause of your tears. You deserve all the love, care, and happiness in the world.\n\nPlease forgive me, jaan. I promise to do better, to love you more deeply, and to cherish every moment with you.\n\nYou complete me, and I love you more than words can ever express. ❤️',
              ]}
              speed={70}
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '1.1rem',
                color: '#EC4899',
                whiteSpace: 'pre-line',
                lineHeight: '1.8',
              }}
            />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 20 }}
          className="text-center"
        >
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-pink-400 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Continue 💕
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ApologyPage;
