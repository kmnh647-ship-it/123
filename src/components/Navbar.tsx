import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../lib/utils';

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)']
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(12px)']
  );

  return (
    <motion.nav 
      style={{ backgroundColor, backdropFilter: backdropBlur, WebkitBackdropFilter: backdropBlur }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 text-xs font-medium text-gray-300 tracking-wide">
          <div className="flex-shrink-0 cursor-pointer text-white">
            <span className="text-lg font-bold tracking-tighter">Visiona</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">概述</a>
            <a href="#" className="hover:text-white transition-colors">设计</a>
            <a href="#" className="hover:text-white transition-colors">技术规格</a>
            <a href="#" className="hover:text-white transition-colors">功能</a>
          </div>
          <div className="flex items-center space-x-4">
            <Search className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
            <ShoppingBag className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
            <Menu className="w-4 h-4 md:hidden cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
