import { useCrypto } from '../context/CryptoContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const CURRENCIES = ['usd', 'eur', 'gbp', 'jpy', 'php'];

const Analysis = () => {
  const { coins, currency, setCurrency } = useCrypto();

  // ✅ symbol must be INSIDE the component to access currency
  const CURRENCY_SYMBOLS = { usd: '$', eur: '€', gbp: '£', jpy: '¥', php: '₱' };
  const symbol = CURRENCY_SYMBOLS[currency] || '$';

  const top5 = coins.slice(0, 5);

  const changeData = coins.map(coin => ({
    name: coin.symbol.toUpperCase(),
    change: coin.price_change_percentage_24h?.toFixed(2),
    volume: (coin.total_volume / 1e6).toFixed(0),
  }));

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-purple-400 tracking-tight">
        🔬 Market Analysis
      </h1>
      <p className="text-gray-400 mb-8 text-sm">Deeper insights and currency comparison tools</p>

      {/* Currency Switcher */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 mb-8">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
          💱 Currency — changes prices on Home page too
        </h2>
        <div className="flex gap-3 flex-wrap">
          {CURRENCIES.map(cur => (
            <button
              key={cur}
              onClick={() => setCurrency(cur)}
              className={`px-5 py-2 rounded-lg font-mono text-sm font-bold uppercase transition-all ${
                currency === cur
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          ✅ This uses <span className="text-purple-400 font-mono">setCurrency</span> from Context API — no prop drilling needed!
        </p>
      </div>

      {/* 24h Change Chart */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 mb-8">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
          📉 24h Price Change (%)
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={changeData}>
              <defs>
                <linearGradient id="colorChange" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} tickFormatter={v => `${v}%`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                formatter={(v) => [`${v}%`, '24h Change']}
              />
              <Area type="monotone" dataKey="change" stroke="#a78bfa" fill="url(#colorChange)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top 5 Stats Cards */}
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
        🏆 Top 5 Coins — Detailed Stats
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {top5.map(coin => {
          const isPos = coin.price_change_percentage_24h >= 0;
          return (
            <div key={coin.id} className="bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-purple-500 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-bold">{coin.name}</p>
                  <p className="text-xs text-gray-400 uppercase">{coin.symbol} · Rank #{coin.market_cap_rank}</p>
                </div>
              </div>
              <p className="text-2xl font-mono font-bold mb-1">
                {symbol}{coin.current_price.toLocaleString()}
              </p>
              <div className={`text-sm font-semibold ${isPos ? 'text-green-400' : 'text-red-400'}`}>
                {isPos ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24h)
              </div>
              <div className="mt-3 pt-3 border-t border-gray-700 grid grid-cols-2 gap-2 text-xs text-gray-400">
                <div>
                  <p className="text-gray-500">Market Cap</p>
                  <p className="text-white">{symbol}{(coin.market_cap / 1e9).toFixed(2)}B</p>
                </div>
                <div>
                  <p className="text-gray-500">24h Volume</p>
                  <p className="text-white">{symbol}{(coin.total_volume / 1e6).toFixed(0)}M</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Analysis;


