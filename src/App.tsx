/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import DiscoveryHero from './components/DiscoveryHero';
import Menu from './components/Menu';
import CauldronCart from './components/CauldronCart';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-slate-100 font-serif relative border-8 border-[#1a1a1a] selection:bg-[#f2a93b]/30 selection:text-white">
      <Navbar />
      <DiscoveryHero />
      <Menu />
      <CauldronCart />
      
      <footer className="border-t border-slate-800 py-12 text-center mt-20">
        <div className="container mx-auto px-6">
          <p className="text-slate-500 font-sans text-xs uppercase tracking-tighter mb-4 flex items-center justify-center gap-4">
            <div className="w-12 h-[1px] bg-slate-700"></div>
            <span>Next Batch Ready In: <span className="text-[#4f46e5] font-bold ml-1 animate-pulse">14:22</span></span>
          </p>
          <p className="text-slate-600 font-sans text-[10px] tracking-widest uppercase mt-8">
            &copy; {new Date().getFullYear()} Potions Artisanal Lab — All Rights Reserved
          </p>
        </div>
      </footer>
    </main>
  );
}
