import { ArrowRight, Rocket } from 'lucide-react';
import XAppleIcon from '../components/Shared/xAppleIcon';

export default function ProductsPage() {
  return (
    <main className="pt-20 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Title Section - Added darker background to highlight the text, matching the image */}
        <div className="mb-12 inline-flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <Rocket className="w-6 h-6 text-xc-gray/40" />
            <h1 className="text-3xl md:text-4xl font-light text-white bg-black/30 px-2 py-1 rounded-md">Products under <span className="font-normal">xCombinator</span></h1>
          </div>
          <p className="text-xc-gray/70">
            xCombinator serves as an <span className="text-white/90">umbrella organization</span> for our suite of products
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors group relative backdrop-blur-sm">
            <div className="absolute top-6 right-6">
              <ArrowRight className="w-5 h-5 text-xc-gray/30 group-hover:text-xc-gray/60 group-hover:translate-x-1 transition-all" />
            </div>

            <div className="flex items-center gap-3 mb-4">
              <XAppleIcon size="w-10 h-10" textSize="text-sm" />
              <div>
                <div className="font-medium text-white">xApple</div>
                <div className="text-sm text-xc-gray/50">• Launchpad</div>
              </div>
            </div>

            <p className="text-sm text-xc-gray/70 mb-6">
              xApple - fair launches, real liquidity, and rewards that put traders first.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-4">
              <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">
                𝕏
              </button>
              <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">
                ✈
              </button>
              <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 text-sm text-white/70">
                🌐
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}