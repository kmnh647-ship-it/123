/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImmersiveFeature } from './components/ImmersiveFeature';
import { ColorsFan } from './components/ColorsFan';
import { ThreeDSection } from './components/ThreeDSection';
import { BentoFeatures } from './components/BentoFeatures';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-black text-white font-sans selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <ImmersiveFeature />
      <ColorsFan />
      <ThreeDSection />
      <BentoFeatures />
      <Footer />
    </div>
  );
}
