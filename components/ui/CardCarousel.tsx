// components/CardCarousel.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Card {
  id: number;
  title: string;
  description: string;
  color: string;
}

const cards: Card[] = [
  {
    id: 1,
    title: "Card 1",
    description: "This is the first card",
    color: "bg-red-400",
  },
  {
    id: 2,
    title: "Card 2",
    description: "This is the second card",
    color: "bg-blue-400",
  },
  {
    id: 3,
    title: "Card 3",
    description: "This is the third card",
    color: "bg-green-400",
  },
];

export default function CardCarousel() {
  const [mainCardIndex, setMainCardIndex] = useState<number>(0);

  const handleClick = (index: number) => {
    setMainCardIndex(index);
  };

  return (
    <div className="flex w-full items-center space-x-4  gap-4">
      {/* Main Card */}
      <div className="w-198 h-96 relative overflow-hidden">

      
      <AnimatePresence mode="wait" >

        <motion.div 
          key={cards[mainCardIndex].id}
          className={`w-198 h-96 rounded-xl shadow-xl ${cards[mainCardIndex].color} flex flex-col justify-center items-center text-white`}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5 }}
        >
            <img src="/yaks.jpg" alt="" className="w-full h-full absolute " />
          <h2 className="text-2xl font-bold">{cards[mainCardIndex].title}</h2>
          <p className="mt-4 text-center">{cards[mainCardIndex].description}</p>
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Smaller Cards */}
      <div className="flex  gap-20">
        {cards.map((card, index) => {
          if (index === mainCardIndex) return null; // skip main card
          return (
            <motion.div
              key={card.id}
              className={`w-140 h-68 rounded-lg shadow-md cursor-pointer ${card.color} flex items-center justify-center text-white text-center`}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleClick(index)}
              layoutId={`card-${card.id}`}
            >
              <h3 className="font-semibold">{card.title}</h3>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
