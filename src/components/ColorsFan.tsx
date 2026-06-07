import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../lib/utils';

const COLORS = [
  { id: 'titanium', name: '原色钛金属', color: 'bg-[#A5A5A9]' },
  { id: 'graphite', name: '石墨色', color: 'bg-[#4B4B4D]' },
  { id: 'silver', name: '星光白', color: 'bg-[#E3E4E5]' },
  { id: 'navy', name: '午夜蓝', color: 'bg-[#2E3C4E]' },
];

export function ColorsFan() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  return (
    <section className="bg-white py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-black mb-4">
             四款质感，<br />各路风格尽显。
          </h2>
          <p className="text-xl text-gray-500 font-medium">航空级钛金属边框，轻盈坚固，为卓越而造。</p>
        </div>

        <div ref={containerRef} className="relative h-[600px] flex justify-center items-center">
          {COLORS.map((item, index) => {
            // Fan out animation calculation
            const isCenter = index === 1;
            const direction = index - 1.5; // -1.5, -0.5, 0.5, 1.5
            
            const rotate = useTransform(scrollYProgress, [0, 1], [0, direction * 15]);
            const x = useTransform(scrollYProgress, [0, 1], [0, direction * 150]);
            const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, -Math.abs(direction * 10), Math.abs(direction * 40)]);
            
            return (
              <motion.div
                key={item.id}
                style={{ rotate, x, y }}
                className="absolute origin-bottom w-64 h-96 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-white overflow-hidden flex flex-col justify-end p-6"
              >
                {/* Abstract representation of the colored frame */}
                <div className={cn("absolute inset-0 z-0", item.color)} />
                {/* Lens reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent z-10" />
                <div className="relative z-20 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full self-center">
                  <span className="text-sm font-semibold text-black">{item.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
