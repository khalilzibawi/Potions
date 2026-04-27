import { useState, useEffect } from 'react';
import { ShoppingBag, Hexagon } from 'lucide-react';
import { useCauldron } from '../store/useCauldron';

export default function Navbar() {
  const { toggleCart, items } = useCauldron();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'py-4 glass-panel border-b-0 rounded-none' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="text-2xl tracking-[0.2em] font-bold text-[#f2a93b] uppercase">
          Potions
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-sans uppercase tracking-widest text-slate-400">
          <a href="#menu" className="hover:text-[#f2a93b] transition-colors">The Lab</a>
          <a href="#about" className="hover:text-[#f2a93b] transition-colors">Our Ritual</a>
          <a href="#rewards" className="hover:text-[#f2a93b] transition-colors">XP Rewards</a>
        </div>

        <button 
          onClick={toggleCart}
          className="relative bg-[#1a1a1a] p-3 rounded-full border border-[#f2a93b]/30 text-slate-100 hover:text-[#f2a93b] transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-[18px] h-[18px]" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#4f46e5] text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full shadow-[0_0_8px_#4f46e5]">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
