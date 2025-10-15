import { useState, useMemo } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = useMemo(() => [
    { name: 'Ambassadors', page: 'ambassadors' },
    { name: 'our products', page: 'products' },
    { name: '$X', page: 'sx' },
    { name: 'contact us', page: 'contact' },
  ], []);

  const handleNavigate = (page) => {
    if (page !== 'contact') {
      setCurrentPage(page);
    }
    setIsMenuOpen(false);
  };

  const getNavLinkClass = (page) => {
    return `text-sm transition-colors relative pb-1 ${
      currentPage === page 
        ? 'text-white font-medium after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white' 
        : 'text-xc-gray/70 hover:text-white'
    }`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#07070b]/80 backdrop-blur-md border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => handleNavigate('home')} className="text-xl font-light tracking-tight text-white hover:text-white/70 transition-colors">
          xCombinator
        </button>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-8">
          {navItems.map(item => (
            <button
              key={item.page}
              onClick={() => handleNavigate(item.page)}
              className={getNavLinkClass(item.page)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="sm:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      
      {/* Mobile Menu Overlay */}
      <div 
        className={`sm:hidden absolute top-[70px] left-0 right-0 bg-[#07070b]/95 backdrop-blur-lg border-t border-white/5 transition-all duration-300 ${
          isMenuOpen ? 'max-h-60 opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col gap-4 px-6">
          {navItems.map(item => (
            <button
              key={item.page}
              onClick={() => handleNavigate(item.page)}
              className={`text-base text-left py-1 transition-colors ${
                item.page === currentPage ? 'text-white font-medium' : 'text-xc-gray/70 hover:text-white'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}   