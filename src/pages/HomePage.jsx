import { ArrowRight, Eye, Star, Code, Zap } from 'lucide-react';
import { useMemo } from 'react';
import XAppleIcon from '../components/Shared/xAppleIcon';

export default function HomePage({ setCurrentPage }) {
  const features = useMemo(() => [
    { icon: Eye, title: 'Expert guidance', subtitle: 'Industry leaders help scale your project' },
    { icon: Star, title: 'Full launch support', subtitle: 'From token creation to marketing' },
    { icon: Code, title: 'Solana native', subtitle: 'Leverage our best tools for effortless launches' }, 
    { icon: Zap, title: 'Whale connections', subtitle: 'Instant traction with top traders and investors' },
  ], []);

  return (
    // 1. Reduced vertical padding on the main element (pt-4 pb-0)
    <main className="pt-4 pb-0"> 
      <div className="max-w-7xl mx-auto px-6">
        
        {/* xApple Banner - Kept at the top, but reduced py */}
        <div className="flex justify-end py-4"> 
          <button onClick={() => setCurrentPage('products')} className="flex items-center gap-3 bg-white/5 rounded-full pl-4 pr-3 py-2 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-2">
              <XAppleIcon size="w-6 h-6" textSize="text-xs" /> 
              <div className='text-left'>
                <div className="text-sm font-medium text-white">xApple</div>
                <div className="text-xs text-xc-gray/60">Meet our latest Product!</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-xc-gray/60 group-hover:text-white transition-colors group-hover:translate-x-0.5" />
          </button>
        </div>
        
        {/* Hero Section - Removed min-h-[60vh] and used justify-start/pt to push content up */}
        <div className="flex flex-col justify-start pt-10"> 
          <h1 className="text-4xl md:text-6xl font-light leading-snug md:leading-tight mb-6 text-white max-w-4xl">
            Currently, helping people <span className="font-normal">launch</span> on Solana
          </h1>
          <div className="flex items-center flex-wrap gap-x-6 gap-y-2 mb-8">
            <span className="text-sm text-xc-gray/60">(-) $X Marketcap •</span>
            <span className="text-xl md:text-2xl font-light text-white">$7,789,567.45</span>
          </div>
          <button
            onClick={() => setCurrentPage('products')}
            className="inline-flex items-center gap-2 text-sm text-xc-gray/70 hover:text-white transition-colors group w-fit bg-white/5 px-4 py-2 rounded-lg border border-white/10"
          >
            View our suite of products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* Features Grid - Significantly reduced top padding (pt-12 pb-16) and removed border (it's often hidden by the footer positioning) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12 pb-16">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <feature.icon className="w-5 h-5 text-xc-gray/40 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium">
                  <span className="text-white/90">{feature.title}</span> 
                  <span className="text-xc-gray/50 block text-xs mt-1 leading-snug">{feature.subtitle}</span>
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}