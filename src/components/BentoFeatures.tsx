import React from 'react';
import { Cpu, Battery, Wifi, Eye } from 'lucide-react';

export function BentoFeatures() {
  return (
    <section className="bg-[#f5f5f7] py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black text-center mb-16">
          强大的心脏，更持久的陪伴。
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Main feature */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
              <Cpu className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-2xl font-bold mb-2">M3+ 全新自研芯片</h3>
              <p className="text-gray-500 font-medium max-w-sm">
                专为空间计算打造的架构。高达毫秒级的延迟控制，眼动追踪与手势识别如同本能般自然。
              </p>
            </div>
            {/* Decorative background element */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-slate-100 rounded-tl-full translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700"></div>
          </div>

          {/* Battery */}
          <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div>
               <Battery className="w-8 h-8 text-green-500 mb-4" />
               <h3 className="text-xl font-bold mb-2">全天续航</h3>
               <p className="text-gray-500 font-medium text-sm">
                 外置电池组设计，随插随用。长达 18 小时的续航时间。
               </p>
            </div>
            <div className="mt-8 text-4xl font-bold tracking-tighter text-black w-full text-center">18 hrs</div>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
             <Eye className="w-8 h-8 text-indigo-500 mb-4" />
             <h3 className="text-xl font-bold mb-2">仿生复眼系统</h3>
             <p className="text-gray-500 font-medium text-sm">
               12 颗传感器默契协作，捕捉环境的同时精确识别人眼意图。
             </p>
          </div>

          {/* Connectivity */}
          <div className="md:col-span-2 bg-black rounded-3xl p-8 md:p-12 shadow-sm text-white overflow-hidden relative">
             <div className="relative z-10 flex flex-col justify-center h-full">
               <Wifi className="w-10 h-10 text-white mb-6" />
               <h3 className="text-2xl font-bold mb-2">Wi-Fi 7 超高速串流</h3>
               <p className="text-gray-400 font-medium max-w-md text-sm md:text-base">
                 比以往快 4 倍的网络传输，无损享受高质量 4K 空间视频与实时云端算力。拒绝丝毫卡顿。
               </p>
             </div>
             {/* Abstract signal waves */}
             <div className="absolute -right-10 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-30">
               <div className="w-32 h-32 border border-white/40 rounded-full"></div>
               <div className="w-64 h-64 border border-white/30 rounded-full absolute"></div>
               <div className="w-96 h-96 border border-white/20 rounded-full absolute"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
