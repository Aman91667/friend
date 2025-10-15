import { ArrowRight } from 'lucide-react';
import XAppleIcon from '../components/Shared/xAppleIcon';

export default function SXPage() {
  return (
    <main className="pt-20 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Header Section */}
        <div className="mb-12">
          <p className="text-sm text-xc-gray/50 mb-4">$X Token, The Backbone of xCombinator</p>
          <div className="text-base text-xc-gray/70 mb-2 max-w-md">
            $X has launched on <span className="text-white">Solana's top DEX</span> as an <span className="text-white">SPL-22 token</span> on the <span className="text-emerald-500">Solana network</span>
          </div>
          {/* Placeholder for the Google and Solana icons seen near the text in the image */}
          <div className="flex items-center gap-4 mt-4 text-xs text-xc-gray/50">
            <span>[G Icon]</span> 
            <span>[Solana Logo]</span>
          </div>
        </div>

        {/* --- Main Two-Column Content Grid (Desktop Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          
          {/* COLUMN 1: Stats & Deflationary Mechanism (Left Side on Desktop) */}
          <div className="lg:order-1">
            
            {/* Stats Card / Ecosystem Strength */}
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-light mb-4 leading-snug">
                <span className="text-xc-gray/70">With</span> <span className="text-white">every new project</span><span className="text-xc-gray/70">, the xCombinator ecosystem strengthens, and so does the value of $X</span>
              </h2>
            </div>

            <div className="mb-12">
              <div className="text-sm text-xc-gray/50 mb-2">$X Marketcap</div>
              <div className="text-3xl md:text-4xl font-light mb-1 text-white">$7,789,567.45</div>
              <div className="text-emerald-500 text-sm">active</div>
              <div className="grid grid-cols-2 gap-8 text-sm mt-4">
                <div>
                  <span className="text-xc-gray/60">Total supply: </span>
                  <span className="text-white">1.1 Billion</span>
                </div>
                <div>
                  <span className="text-xc-gray/60">Circulating supply: </span>
                  <span className="text-white">1.1 Billion</span>
                </div>
              </div>
            </div>

            {/* Deflationary Mechanism Section */}
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-light mb-8 text-white leading-relaxed">
                xCombinator ensures a <span className="font-normal">deflationary supply mechanism</span> through constant buybacks
              </h2>
              
              {/* Buyback Detail Card (Replacing the placeholder tweet) */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 backdrop-blur-sm relative overflow-hidden">
                <div className="text-sm text-white/90 font-medium mb-3">Buyback: $34K</div>
                <p className="text-xs text-xc-gray/70 mb-4">
                    The recurring buyback benefits $X liquidity and creates a stronger floor.
                </p>
                <div className="text-xs text-emerald-500">More projects = More $X Buybacks = Deflation/Liquidity</div>
                <div className="w-full h-16 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 left-0"></div>
              </div>
            </div>
          </div>
          
          {/* COLUMN 2: Ecosystem & xApple Card (Right Side on Desktop) */}
          <div className="lg:order-2">
            <h3 className="text-4xl font-light mb-4 text-white">
                <span className="font-normal">$X</span> powers the xCombinator ecosystem
            </h3>
            <p className="text-xc-gray/70 leading-relaxed mb-8">
                $X isn't just a token—it's ownership in the next era of Solana products.
            </p>

            {/* xApple Product Card */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-colors group relative backdrop-blur-sm">
                <div className="absolute top-6 right-6">
                    <ArrowRight className="w-5 h-5 text-xc-gray/30 group-hover:text-xc-gray/60 group-hover:translate-x-1 transition-all" />
                </div>
                <div className="flex items-start gap-4 mb-4">
                    <XAppleIcon size="w-10 h-10" textSize="text-sm" />
                    <div>
                        <div className="font-medium text-white">xApple <span className="text-sm text-xc-gray/50">• Launchpad</span></div>
                        <span className="text-xs bg-white/5 px-2 py-1 rounded text-xc-gray/60 border border-white/10 mt-1 inline-block">Project Status: Active</span>
                    </div>
                </div>
                <p className="text-sm text-xc-gray/70 leading-relaxed">The coin that thinks faster than you can blink. Ride the wave of machine intelligence and memes.</p>
                
                {/* Social Buttons */}
                <div className="flex items-center gap-4 mt-6">
                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">𝕏</button>
                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">✈</button>
                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">🌐</button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}