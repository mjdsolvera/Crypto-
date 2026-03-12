import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CryptoProvider } from './context/CryptoContext';
import Home from './pages/Home';
import Analysis from './pages/Analysis';

const NavBar = () => {
  const location = useLocation();
  return (
    <nav className="sticky top-0 z-50 px-6 py-4 bg-gray-900 border-b border-gray-700 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-2">
        <span className="text-cyan-400 text-xl">◈</span>
        <h1 className="text-lg font-bold tracking-widest text-white">CRYPTO-PULSE</h1>
      </div>
      <div className="flex gap-6">
        <Link
          to="/"
          className={`font-semibold text-sm transition-colors ${
            location.pathname === '/' ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
          }`}
        >
          Market
        </Link>
        <Link
          to="/analysis"
          className={`font-semibold text-sm transition-colors ${
            location.pathname === '/analysis' ? 'text-purple-400' : 'text-gray-400 hover:text-white'
          }`}
        >
          Analysis
        </Link>
      </div>
    </nav>
  );
};

function App() {
  return (
    <CryptoProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analysis" element={<Analysis />} />
        </Routes>
      </Router>
    </CryptoProvider>
  );
}

export default App;


