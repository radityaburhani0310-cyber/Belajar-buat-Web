import Image from 'next/image';
import { ShoppingBag, Menu, Leaf, Truck, ShieldCheck } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-b from-[#f9f1db] to-[#fdfbf7]">
      {/* Sun Graphic in Background (mimicking the image's sunrise) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none opacity-60">
        <div className="absolute inset-0 bg-[#ffe8aa] rounded-full blur-[100px] mix-blend-multiply"></div>
        {/* Concentric sun rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[40px] border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[40px] border-white/10 rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="w-full px-6 md:px-12 py-6 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-[#5b8c33]" />
          <span className="font-playfair font-bold text-2xl text-stone-900 tracking-wide">Nature&apos;s Yield</span>
        </div>
        <div className="hidden md:flex items-center gap-10 font-sans font-medium text-sm text-stone-700 tracking-wide">
          <a href="#" className="hover:text-[#5b8c33] transition-colors">Products</a>
          <a href="#" className="hover:text-[#5b8c33] transition-colors">Our Farm</a>
          <a href="#" className="hover:text-[#5b8c33] transition-colors">Nutrition</a>
          <a href="#" className="hover:text-[#5b8c33] transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/50 rounded-full transition-colors backdrop-blur-sm">
            <ShoppingBag className="w-5 h-5 text-stone-800" />
          </button>
          <button className="md:hidden p-2 hover:bg-white/50 rounded-full transition-colors backdrop-blur-sm">
            <Menu className="w-5 h-5 text-stone-800" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center pt-16 pb-16 px-4 md:px-8 relative z-10">
        
        <div className="text-center flex flex-col items-center max-w-4xl mx-auto w-full">
          
          {/* Farm Products Title */}
          <div className="flex flex-col items-center mb-10">
            <div className="flex items-center justify-center gap-4 mb-2">
              <div className="flex flex-col gap-1.5">
                <div className="w-8 md:w-12 h-[3px] bg-[#91322f] rounded-full"></div>
                <div className="w-8 md:w-12 h-[3px] bg-[#91322f] rounded-full"></div>
              </div>
              <h1 className="font-playfair text-6xl md:text-8xl font-bold text-[#91322f] italic tracking-tight leading-none px-2 drop-shadow-sm">
                Farm
              </h1>
              <div className="flex flex-col gap-1.5">
                <div className="w-8 md:w-12 h-[3px] bg-[#91322f] rounded-full"></div>
                <div className="w-8 md:w-12 h-[3px] bg-[#91322f] rounded-full"></div>
              </div>
            </div>
            <h1 className="font-playfair text-6xl md:text-8xl font-bold text-[#91322f] italic tracking-tight leading-none drop-shadow-sm">
              Products
            </h1>
          </div>

          {/* Healthy Nutrition Badge - Wooden Sign Style */}
          <div className="relative mb-20 group cursor-default">
            {/* Back layers for wood depth */}
            <div className="absolute inset-0 bg-[#a67c52] rounded-sm transform rotate-2 scale-105 shadow-md transition-transform group-hover:rotate-3"></div>
            <div className="absolute inset-0 bg-[#8b6139] rounded-sm transform -rotate-1 scale-105 transition-transform group-hover:-rotate-2"></div>
            
            {/* Main board */}
            <div className="relative px-12 py-5 bg-[#dcb183] border-2 border-[#8b6139] rounded-sm flex flex-col items-center justify-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)]">
              {/* Wood texture effect */}
              <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_4px,#000_4px,#000_5px)] mix-blend-multiply pointer-events-none"></div>
              
              <span className="font-serif font-semibold tracking-[0.25em] text-[#3e2413] text-lg md:text-xl leading-tight relative z-10 drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                HEALTHY
              </span>
              <div className="w-[85%] h-px bg-[#3e2413]/40 my-2 relative z-10"></div>
              <span className="font-serif font-semibold tracking-[0.25em] text-[#3e2413] text-lg md:text-xl leading-tight relative z-10 drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                NUTRITION
              </span>
            </div>
          </div>

          {/* Landscape Image wrapping */}
          <div className="w-full h-[450px] md:h-[550px] relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white/60 group">
            <Image 
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=2074&auto=format&fit=crop"
              alt="Beautiful farm landscape"
              fill
              className="object-cover object-center transform transition-transform duration-1000 group-hover:scale-105"
              priority
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
            
            {/* Floating UI Element on Image */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-auto bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-3xl max-w-sm border border-white/40 shadow-2xl transform transition-transform translate-y-0 group-hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#5b8c33]/10 p-2 rounded-full">
                  <Leaf className="w-5 h-5 text-[#5b8c33]" />
                </div>
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-stone-900">100% Grass-Fed</h3>
              </div>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                Our dairy and meat products come from cows raised on vibrant, pesticide-free pastures. Taste the genuine essence of farm-fresh nutrition.
              </p>
              <button className="bg-[#5b8c33] hover:bg-[#4a7229] text-white px-8 py-3 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl w-full flex justify-center items-center gap-2">
                Explore Range
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
