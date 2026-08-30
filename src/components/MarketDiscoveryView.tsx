import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  MapPin,
  Sparkles,
  Info,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Store,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';

interface MarketDiscoveryViewProps {
  onOpenAIAdvisor: () => void;
  onSelectDistrictToFilter?: (district: string) => void;
}

export const MarketDiscoveryView: React.FC<MarketDiscoveryViewProps> = ({
  onOpenAIAdvisor,
  onSelectDistrictToFilter,
}) => {
  const { marketRates, priceHistory, language } = useApp();
  const t = useT(language);
  const [selectedCommodity, setSelectedCommodity] = useState<'all' | 'chicken' | 'egg'>('all');
  const [timeRange, setTimeRange] = useState<'7d' | '30d'>('30d');

  const filteredRates = marketRates.filter((m) =>
    selectedCommodity === 'all' ? true : m.commodity === selectedCommodity
  );

  // Overall State Summary Metric Cards
  const avgSmiChicken = 124.2;
  const avgSmiEgg = 5.12;

  return (
    <div className="space-y-6">
      {/* Header Banner with Price Engine Philosophy */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Source Price Discovery Engine</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight font-serif">
              {language === 'te' ? 'ఆంధ్రప్రదేశ్ ప్రత్యక్ష పౌల్ట్రీ ధరల సూచిక' : "Andhra Pradesh Live Poultry Price Index"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
              Calculated using <strong className="text-slate-200">Volume-Weighted Trimmed Medians</strong> from verified platform weighbridge settlements, eliminating single-party price manipulation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenAIAdvisor}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-950/50 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.aiPriceAdvisor}</span>
            </button>
          </div>
        </div>

        {/* 4 Pillars of Price Discovery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              {t.referenceRate}
            </div>
            <div className="text-lg font-bold text-slate-200 mt-0.5">₹122.00 /kg</div>
            <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
              <span>Official morning bulletin</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              {t.indicativeRate}
            </div>
            <div className="text-lg font-bold text-cyan-400 mt-0.5">₹124.50 /kg</div>
            <div className="text-[10px] text-cyan-500/80 mt-0.5">Platform pre-trade benchmark</div>
          </div>

          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 relative">
            <div className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <span>{t.suvrexaIndex}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="text-lg font-bold text-amber-300 mt-0.5">₹123.85 /kg</div>
            <div className="text-[10px] text-emerald-400 mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>+3.17% (24h Trend)</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              {t.executedRate}
            </div>
            <div className="text-lg font-bold text-emerald-400 mt-0.5">₹123.50 /kg</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Verified weighbridge median</div>
          </div>
        </div>
      </div>

      {/* Commodity Filters & Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            Category:
          </span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setSelectedCommodity('all')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                selectedCommodity === 'all'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Commodities
            </button>
            <button
              onClick={() => setSelectedCommodity('chicken')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${
                selectedCommodity === 'chicken'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3 h-3" />
              Chicken Broiler
            </button>
            <button
              onClick={() => setSelectedCommodity('egg')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${
                selectedCommodity === 'egg'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Store className="w-3 h-3" />
              Egg (Layer)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-400">Timeframe:</span>
          <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-2.5 py-0.5 rounded text-xs font-medium ${
                timeRange === '7d' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-2.5 py-0.5 rounded text-xs font-medium ${
                timeRange === '30d' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400'
              }`}
            >
              30 Days
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 30-Day Index Trend Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span>Price Trend & Spread: Suvrexa Index vs Reference vs Executed</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Daily movements across Andhra Pradesh broiler farming zones
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Suvrexa Index
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                Executed Trade
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                NECC Reference
              </span>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={['dataMin - 4', 'dataMax + 4']} stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#090d16',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                  formatter={(value: any) => [`₹${value}`, 'Price / kg']}
                />
                <Line
                  type="monotone"
                  dataKey="suvrexaIndex"
                  name="Suvrexa Index"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#f59e0b' }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="executedRate"
                  name="Executed Median"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 3, fill: '#10b981' }}
                />
                <Line
                  type="monotone"
                  dataKey="referenceRate"
                  name="NECC Ref"
                  stroke="#64748b"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Trade Volume Breakdown */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Verified Daily Volume</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Live bird tonnage traded across AP districts today
            </p>

            <div className="mt-4 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceHistory.slice(-5)} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#090d16',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '11px',
                    }}
                    formatter={(value: any) => [`${(value / 1000).toFixed(0)}k units`, 'Traded Volume']}
                  />
                  <Bar dataKey="volumeBirdsOrTrays" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Today's Total Settled:</span>
            <strong className="text-emerald-400 font-bold text-sm">2,480 Metric Tons</strong>
          </div>
        </div>
      </div>

      {/* District-by-District Live Discovery Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-md overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>District-Level Real-Time Poultry Rates</span>
            </h2>
            <p className="text-xs text-slate-400">
              Live quotes and verified trade rates across Andhra Pradesh & neighboring hubs
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono">Auto-refreshed with weighbridge telemetry</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">District / Zone</th>
                <th className="py-3 px-4">Commodity</th>
                <th className="py-3 px-4 text-right">NECC / Ref</th>
                <th className="py-3 px-4 text-right">Farmer Ask</th>
                <th className="py-3 px-4 text-right">Trader Bid</th>
                <th className="py-3 px-4 text-right text-amber-400 font-bold">Suvrexa Index</th>
                <th className="py-3 px-4 text-right">24h Movement</th>
                <th className="py-3 px-4 text-right">Verified Vol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredRates.map((rate) => {
                const isPositive = rate.changePct >= 0;
                return (
                  <tr
                    key={rate.id}
                    className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                    onClick={() => onSelectDistrictToFilter?.(rate.district)}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400/80" />
                        <span>{rate.district}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">{rate.state}</div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="font-medium">{rate.breedOrType}</span>
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-400 font-mono">
                      ₹{rate.referenceRateNecc.toFixed(2)}
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-300 font-mono">
                      ₹{rate.sellerAvgAsk.toFixed(2)}
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-300 font-mono">
                      ₹{rate.buyerAvgBid.toFixed(2)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono">
                      <span className="font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-700/40 text-xs sm:text-sm">
                        ₹{rate.suvrexaMarketIndex.toFixed(2)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded ${
                          isPositive
                            ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50'
                            : 'bg-rose-950/70 text-rose-400 border border-rose-800/50'
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {isPositive ? `+${rate.changePct}%` : `${rate.changePct}%`}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono text-slate-300">
                      <div className="font-bold">
                        {rate.commodity === 'egg'
                          ? `${(rate.volumeTonsToday / 100000).toFixed(1)} Lakh pcs`
                          : `${rate.volumeTonsToday} Tons`}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {rate.verifiedTransactionsCount} trades
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Anti-Manipulation & Integrity Methodology Notice */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3 text-xs text-slate-400">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-200 font-semibold">Suvrexa Price Integrity Standard:</strong>{' '}
          Suvrexa Market Index excludes top and bottom 5% outlier quotes to prevent artificial syndicate pumping. Only transactions settled through authorized digital weighment and verified buyer-seller bank/UPI payments contribute to the official index.
        </div>
      </div>
    </div>
  );
};
