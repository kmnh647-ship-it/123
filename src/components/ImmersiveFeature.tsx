import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function ImmersiveFeature() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Fade in and scale text as it enters viewport
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 1]);
  const bgShade = useTransform(scrollYProgress, [0.2, 0.5], ['#000000', '#1D1D1F']);

  return (
    <motion.section 
      style={{ backgroundColor: bgShade }}
      ref={containerRef} 
      className="h-[150vh] flex items-center justify-center relative overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 overflow-hidden">
        
        {/* Background ambient lighting */}
        <motion.div 
            style={{ opacity: textOpacity }}
            className="absolute right-0 top-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" 
        />
        <motion.div 
            style={{ opacity: textOpacity }}
            className="absolute left-0 bottom-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" 
        />

        <motion.div 
          style={{ opacity: textOpacity, scale: textScale }}
          className="max-w-4xl mx-auto text-center z-10"
        >
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-6">
             打破虚实边界，<br className="hidden md:block"/> 
             看见全新的世界。
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-medium tracking-tight">
            全色域 Micro-OLED 显示屏，将超高分辨率的虚拟视界无缝融入现实。
            这是属于你的个人空间，不受任何边界限制。
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
