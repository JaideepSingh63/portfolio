import { motion } from 'framer-motion';
import { useMemo } from 'react';

const TOOLS = [
  "CANVA", "FIGMA", "PHOTOSHOP", "AFTER EFFECTS",
  "ILLUSTRATOR", "PREMIERE", "CAPCUT", "DA VINCI",
  "LIGHTROOM", "CORELDRAW", "BLENDER", "INDESIGN"
];

const FloatingWord = ({ word, index }: { word: string; index: number }) => {
  // Generate stable random values based on index
  const randoms = useMemo(() => ({
    left: Math.random() * 95,
    top: Math.random() * 95,
    duration: 15 + Math.random() * 40,
    delay: Math.random() * -30,
    opacity: 0.07 + Math.random() * 0.1, // Reverted opacity
    fontSize: 18 + Math.random() * 55,
    rotation: Math.random() * 60 - 30,
    moveX: (Math.random() - 0.5) * 120,
    moveY: (Math.random() - 0.5) * 120,
  }), [index]);

  return (
    <motion.div
      initial={{
        left: `${randoms.left}%`,
        top: `${randoms.top}%`,
        opacity: 0,
        rotate: randoms.rotation
      }}
      animate={{
        x: [0, randoms.moveX, 0],
        y: [0, randoms.moveY, 0],
        opacity: [0, randoms.opacity, randoms.opacity, 0],
      }}
      transition={{
        duration: randoms.duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: randoms.delay
      }}
      className="absolute font-black tracking-tighter italic select-none pointer-events-none text-ink whitespace-nowrap"
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: `${randoms.fontSize}px`,
      }}
    >
      {word}
    </motion.div>
  );
};

export function DesignToolsBackground() {
  // Create a much larger set of words for higher density - 100 items
  const displayTools = useMemo(() => {
    const list = [];
    for (let i = 0; i < 100; i++) {
      list.push({ word: TOOLS[i % TOOLS.length], id: i });
    }
    return list;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30">
      {displayTools.map((item) => (
        <FloatingWord key={item.id} word={item.word} index={item.id} />
      ))}
    </div>
  );
}
