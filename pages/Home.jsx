import { useState, useRef, useEffect } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import MarketChart from '../components/MarketChart';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';

const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins, currency } = useCrypto();
  const [search, setSearch] = useState('');
  const searchRef = useRef(null);

  // ✅ Currency symbol map
  const CURRENCY_SYMBOLS = { usd: '$', eur: '€', gbp: '£', jpy: '¥', php: '₱' };
  const symbol = CURRENCY_SYMBOLS[currency] || '$';

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-cyan-400">
        <div className="text-4xl mb-4 animate-spin">⟳</div>
        <p className="text-xl font-mono tracking-widest animate-pulse">Scanning Blockchain...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-red-400">
        <div className="text-5xl mb-4">⚠️</div>
        <p className="text-xl font-mono">{error}</p>
        <p className="text-gray-400 mt-2 text-sm">Check your connection or try again later.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-cyan-400 tracking-tight">
        📈 Live Market
      </h1>
      <p className="text-gray-400 mb-6 text-sm">Top 10 cryptocurrencies by market cap</p>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          ref={searchRef}
          type="text"
          placeholder="Search coins..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
        />
      </div>

      {/* Coin Table */}
      <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 mb-6">
        <div className="grid grid-cols-6 text-xs text-gray-400 uppercase tracking-wider px-4 py-3 border-b border-gray-700 font-semibold">
          <span className="col-span-2">Coin</span>
          <span className="text-right">Price</span>
          <span className="text-right">24h Change</span>
          <span className="text-right">Market Cap</span>
          <span className="text-right">Rank</span>
        </div>

        {filteredCoins.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No coins match "<span className="text-gray-300">{search}</span>"
          </div>
        ) : (
          filteredCoins.map((coin, i) => {
            const isPositive = coin.price_change_percentage_24h >= 0;
            return (
              <div
                key={coin.id}
                className="grid grid-cols-6 items-center px-4 py-4 border-b border-gray-700 hover:bg-gray-750 hover:bg-opacity-50 transition-colors"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Name & Icon */}
                <div className="col-span-2 flex items-center gap-3">
                  <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="font-semibold text-sm">{coin.name}</p>
                    <p className="text-xs text-gray-400 uppercase">{coin.symbol}</p>
                  </div>
                </div>

                {/* Price ✅ */}
                <p className="text-right font-mono text-sm font-semibold">
                  {symbol}{coin.current_price.toLocaleString()}
                </p>

                {/* 24h Change */}
                <div className={`flex items-center justify-end gap-1 text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </div>

                {/* Market Cap ✅ */}
                <p className="text-right text-xs text-gray-300">
                  {symbol}{(coin.market_cap / 1e9).toFixed(2)}B
                </p>

                {/* Rank */}
                <p className="text-right text-xs text-gray-400 font-mono">
                  #{coin.market_cap_rank}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* Chart */}
      <MarketChart />
    </div>
  );
};

export default Home;


