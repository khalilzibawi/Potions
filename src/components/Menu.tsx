import { motion } from 'motion/react';
import { ShoppingBag, Plus } from 'lucide-react';
import { useCauldron, Product } from '../store/useCauldron';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Obsidian Chip Core',
    description: '72% dark matter cacao folded into a browned-butter void matrix. Sea salt crystals finish the reaction.',
    price: 4.50,
    type: 'solid',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1000&auto=format&fit=crop',
    stats: { sweetness: 60, caffeine: 10, richness: 90 }
  },
  {
    id: 'p2',
    name: 'Mana Restorative Cold Brew',
    description: 'Ethiopian single-origin beans steeped to extract maximum clarity. Infused with a hint of lavender smoke.',
    price: 6.00,
    type: 'liquid',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1000&auto=format&fit=crop',
    stats: { sweetness: 20, caffeine: 100, richness: 40 }
  },
  {
    id: 'p3',
    name: 'Ember Spice Snickerdoodle',
    description: 'Infused with Ceylon cinnamon and capsaicin dust. Warms you from the inside out.',
    price: 4.00,
    type: 'solid',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1000&auto=format&fit=crop',
    stats: { sweetness: 75, caffeine: 0, richness: 60 }
  },
  {
    id: 'p4',
    name: 'Void Espresso Matrix',
    description: 'Double ristretto pulled with immense pressure. Dense, syrupy, and awakens the senses.',
    price: 4.50,
    type: 'liquid',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
    stats: { sweetness: 10, caffeine: 95, richness: 85 }
  }
];

export default function Menu() {
  const { addItem } = useCauldron();

  return (
    <section className="py-32 px-12 md:px-16 max-w-8xl mx-auto relative z-10" id="menu">
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-100 italic">The Lab</h2>
        <p className="text-slate-400 font-sans max-w-2xl text-lg leading-relaxed">
          Examine our latest alchemical formulations. Solid constructs and liquid catalysts designed for optimal restoration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {MOCK_PRODUCTS.map((product) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            key={product.id} 
            className="group flex flex-col sm:flex-row bg-[#0f0f0f] border border-slate-800 rounded relative overflow-hidden"
          >
            {/* Image Container */}
            <div className="relative w-full sm:w-2/5 aspect-square sm:aspect-auto min-h-[240px] bg-[#1a1a1a] overflow-hidden border-r border-slate-800">
              <img 
                src={product.image} 
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-40 opacity-70 mix-blend-luminosity"
              />
              
              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0a0a0a]/90 backdrop-blur-sm">
                <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#4f46e5] mb-4 text-center font-bold">Flavor Profile</h4>
                <div className="space-y-4">
                  <StatBar label="Sweetness" value={product.stats.sweetness} />
                  <StatBar label="Caffeine" value={product.stats.caffeine} />
                  <StatBar label="Body" value={product.stats.richness} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between p-8">
              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#f2a93b] mb-2 block font-bold">
                  {product.type === 'solid' ? 'Solid Alchemical Good' : 'Liquid Potion'}
                </span>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold italic text-slate-200 leading-tight">{product.name}</h3>
                  <span className="text-lg font-sans font-bold text-[#f2a93b] mt-1 ml-4 block">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-slate-500 font-sans text-sm leading-relaxed mb-6">
                  {product.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-800">
                <button 
                  onClick={() => addItem(product)}
                  className="w-full flex items-center justify-center gap-2 bg-[#1a1a1a] border border-slate-700 px-6 py-3 font-sans font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-colors text-slate-300"
                >
                  <Plus className="w-[14px] h-[14px]" />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Conversion Feature */}
      <div className="mt-24 bg-[#0f0f0f] border-t border-b border-l-4 border-slate-800 border-l-[#4f46e5] p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#4f46e5]/10 blur-[100px]"></div>
        <div className="relative z-10 max-w-xl">
          <h3 className="text-3xl font-bold italic mb-4 text-slate-200">Brew Your Own Box</h3>
          <p className="text-slate-500 font-sans leading-relaxed">Combine any solid and liquid potion for a 10% synergistic discount at checkout. Accelerate your Quest Progress by entering The Lab today.</p>
        </div>
        <button className="relative z-10 bg-[#f2a93b] text-[#0a0a0a] px-10 py-5 font-sans font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(242,169,59,0.3)] whitespace-nowrap">
          Start Bundle
        </button>
      </div>
    </section>
  );
}

function StatBar({ label, value }: { label: string, value: number }) {
  return (
    <div>
      <div className="flex font-sans justify-between text-[10px] uppercase tracking-widest text-slate-500 mb-2">
        <span>{label}</span>
        <span className="text-[#4f46e5] font-bold">{value}%</span>
      </div>
      <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-[#4f46e5]" 
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
