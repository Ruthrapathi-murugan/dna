"use client";
import React from "react";
import { motion } from "framer-motion";
import animationData from "../assets/construction.json";

import Lottie from "lottie-react";


const UnderConstruction = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 text-white relative overflow-hidden">
      
      {/* Background Animated Bubbles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-24 h-24 bg-white/10 rounded-full"
          initial={{ y: 0, opacity: 0.5 }}
          animate={{ y: [0, -50, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.4,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Cartoon Lottie Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className="w-80 md:w-96"
      >
        <Lottie animationData={animationData} loop={true} />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mt-4 text-center drop-shadow-lg"
      >
        🚧 We’re Under Construction 🚧
      </motion.h1>

      {/* Subtitle */}
      <motion.h2
  initial={{ y: 30, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 1, duration: 0.8 }}
  className="mt-4 text-4xl md:text-6xl text-center font-bold leading-tight"
>
  Our amazing new website is coming soon! <br /> Stay tuned for updates.
</motion.h2>
    
   
    </div>
  );
};

export default UnderConstruction;
