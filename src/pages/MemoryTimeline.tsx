import { motion } from 'framer-motion';
import { Heart, Sparkles, Smile } from 'lucide-react';
import img1 from '../images/image1.jpeg';
import img2 from '../images/image2.jpeg';
import img3 from '../images/image4.jpeg';
import img4 from '../images/image7.jpeg';


interface MemoryTimelineProps {
  onNext: () => void;
}

const MemoryTimeline = ({ onNext }: MemoryTimelineProps) => {
  const memories = [
    {
      image: img1,
      caption: 'Our First Laugh',
      icon: <Smile className="text-yellow-500" />,
      color: 'from-yellow-200 to-orange-200',
    },
    {
      image: img2,
      caption: 'Our Cute Fight',
      icon: <Heart className="text-pink-500" fill="currentColor" />,
      color: 'from-pink-200 to-rose-200',
    },
    {
      image: img3,
      caption: 'Forever Starts Here',
      icon: <Sparkles className="text-purple-500" />,
      color: 'from-purple-200 to-pink-200',
    },
    {
      image: img4,
      caption: 'Every Little Moment',
      icon: <Heart className="text-red-500" fill="currentColor" />,
      color: 'from-red-200 to-pink-200',
    },
  ];



  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-lavender-200 via-pink-200 to-peach-200 py-12 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-lavender-100 to-rose-100 opacity-70" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1
            className="text-4xl md:text-5xl font-bold text-rose-600 mb-4"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            Our Beautiful Journey
          </h1>
          <p
            className="text-lg text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Every moment with you is a treasure
          </p>
        </motion.div>

        <div className="space-y-8">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3, duration: 0.8 }}
              className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                } gap-4 items-center`}
            >
              <div className="flex-1">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                  className={`bg-gradient-to-br ${memory.color} p-4 rounded-2xl shadow-xl`}
                >
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-48 md:h-64 object-cover rounded-lg shadow-md"
                  />
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {memory.icon}
                    <p
                      className="text-lg font-semibold text-gray-700"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {memory.caption}
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="flex-shrink-0">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Heart size={20} className="text-white" fill="currentColor" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-12 text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
        >
          <p
            className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            These are just a few of the countless beautiful moments we've shared. Each memory with you is a precious gift I'll cherish forever. ❤️
          </p>
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-pink-400 hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            One More Thing... 💕
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default MemoryTimeline;
