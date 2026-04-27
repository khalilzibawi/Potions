import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Flame } from 'lucide-react';
import { useCauldron } from '../store/useCauldron';

export default function CauldronCart() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, getCartTotal } = useCauldron();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleCart}
              className="fixed inset-0 bg-void/80 backdrop-blur-sm z-40"
            />

            {/* Sidebar Cart */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0f0f0f] border-l-4 border-l-[#1a1a1a] shadow-[-20px_0_40px_rgba(0,0,0,0.8)] z-50 flex flex-col pt-safe-top"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-8 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Flame className="w-6 h-6 text-[#4f46e5]" />
                    {items.length > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4f46e5] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4f46e5]"></span>
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold italic text-slate-200">The Cauldron</h2>
                </div>
                <button
                  onClick={toggleCart}
                  className="p-2 -mr-2 text-slate-500 hover:text-[#f2a93b] transition-colors rounded-full hover:bg-[#1a1a1a]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden p-8 space-y-8">
                <AnimatePresence mode="popLayout">
                  {items.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4"
                    >
                      <ShoppingBag className="w-12 h-12 opacity-20 mb-4" />
                      <p className="font-sans font-bold uppercase tracking-widest text-sm text-center">Your cauldron is empty</p>
                      <button onClick={toggleCart} className="text-[#f2a93b] font-sans text-xs uppercase tracking-widest underline underline-offset-4 hover:brightness-110 transition-colors mt-2">
                        Enter The Lab
                      </button>
                    </motion.div>
                  ) : (
                    items.map((item) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        key={item.id}
                        className="flex gap-6 group"
                      >
                        <div className="relative w-24 h-24 rounded border border-slate-800 overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform group-hover:scale-110 opacity-80 mix-blend-luminosity"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="font-bold italic text-slate-200 leading-tight">{item.name}</h3>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-slate-600 hover:text-red-400 transition-colors p-1"
                              >
                                <X className="w-[14px] h-[14px]" />
                              </button>
                            </div>
                            <span className="text-[#f2a93b] font-sans font-bold text-sm inline-block mt-2">${item.price.toFixed(2)}</span>
                          </div>
                          
                          <div className="flex items-center gap-3 mt-4">
                            <div className="flex items-center border border-slate-700 rounded bg-[#1a1a1a] font-sans">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-2 hover:text-[#f2a93b] text-slate-400 transition-colors"
                              >
                                <Minus className="w-[14px] h-[14px]" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold tabular-nums text-slate-300">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-2 hover:text-[#f2a93b] text-slate-400 transition-colors"
                              >
                                <Plus className="w-[14px] h-[14px]" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="p-8 border-t border-slate-800 bg-[#0f0f0f]">
                  <div className="flex justify-between items-end mb-8 font-sans">
                    <span className="text-slate-500 font-bold text-[10px] tracking-[0.2em] uppercase">Total Essence</span>
                    <span className="text-2xl font-bold text-[#f2a93b]">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-[#f2a93b] text-[#0a0a0a] px-10 py-5 font-sans font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(242,169,59,0.3)] flex items-center justify-center gap-3">
                    Brew & Checkout
                    <ArrowRight className="w-[18px] h-[18px]" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Inline ArrowRight since it was missing above
function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"></path>
      <path d="m12 5 7 7-7 7"></path>
    </svg>
  );
}
