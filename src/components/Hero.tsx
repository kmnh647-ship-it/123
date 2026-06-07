import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div ref={containerRef} className="h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden pt-12">
      <motion.div 
        style={{ y: textY, opacity }}
        className="z-10 flex flex-col items-center mt-12 mb-auto text-white"
      >
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-2">Visiona Pro</h1>
        <p className="text-xl md:text-3xl font-normal text-gray-300 mb-6">看得见 未来。</p>
        <div className="flex items-center gap-6 text-lg">
          <a href="#" className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors">
            购买
          </a>
          <a href="#" className="text-blue-500 hover:underline">
            进一步了解 &gt;
          </a>
        </div>
      </motion.div>

      <motion.div 
        style={{ scale }}
        className="absolute bottom-0 w-full max-w-4xl px-4 z-0 origin-bottom flex justify-center items-end h-2/3"
      >
        {/* Mock image representing the glasses */}
        <div className="w-full h-full bg-gradient-to-t from-[#1D1D1F] to-transparent rounded-t-[3rem] border-t border-l border-r border-[#333] flex items-center justify-center relative overflow-hidden">
             {/* Abstract Glass representation */}
             <div className="absolute top-1/3 flex gap-4 opacity-80">
                 <div className="w-32 h-20 md:w-56 md:h-32 rounded-[2rem] border-4 border-gray-600 bg-black/50 backdrop-blur-md shadow-2xl skew-x-[10deg] rotate-[-5deg]"></div>
                 <div className="w-32 h-20 md:w-56 md:h-32 rounded-[2rem] border-4 border-gray-600 bg-black/50 backdrop-blur-md shadow-2xl skew-x-[-10deg] rotate-[5deg]"></div>
             </div>
             <div className="absolute top-1/4 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 shadow-[0_0_20px_rgba(59,130,246,0.8)]"></div>
        </div>
      </motion.div>
    </div>
  );
}
