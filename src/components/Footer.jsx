export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 text-sm text-xc-gray/50">
          <span>powered by</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded"></div>
            <span className="font-medium text-xc-gray/70">SOLANA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}