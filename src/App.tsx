import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import MysteryGame from './pages/MysteryGame';
import ApologyPage from './pages/ApologyPage';
import LoveLetter from './pages/LoveLetter';
import MemoryTimeline from './pages/MemoryTimeline';
import EndingPage from './pages/EndingPage';
import MusicToggle from './components/MusicToggle';

function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <LandingPage onNext={() => setCurrentPage(1)} />,
    <MysteryGame onNext={() => setCurrentPage(2)} />,
    <ApologyPage onNext={() => setCurrentPage(3)} />,
    <LoveLetter onNext={() => setCurrentPage(4)} />,
    <MemoryTimeline onNext={() => setCurrentPage(5)} />,
    <EndingPage />,
  ];

  const pageVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 },
  };

  const pageTransition = {
    duration: 0.6,
    ease: 'easeInOut',
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MusicToggle />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={pageTransition}
        >
          {pages[currentPage]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
