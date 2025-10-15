import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import SXPage from './pages/SXPage';
import AmbassadorsPage from './pages/AmbassadorsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="torch-bg">
      <div className="relative z-10">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

        {/* MODIFIED: Added bottom padding (pb-20) to ensure content doesn't hide under the fixed Footer */}
        <div className="pt-[76px] sm:pt-[76px] pb-20"> 
          {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
          {currentPage === 'products' && <ProductsPage />}
          {currentPage === 'sx' && <SXPage />}
          {currentPage === 'ambassadors' && <AmbassadorsPage />}
        </div>

        {/* The Footer is now fixed and positioned at the bottom */}
        <Footer />
      </div>
    </div>
  );
}

export default App;