import React, { useState } from 'react';
import {
  Search,
  Plus,
  ShieldCheck,
  Clock,
  MapPin,
  Calendar,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Share2,
  Users,
  CreditCard,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { DemandListing } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface DemandMarketplaceProps {
  onOpenCreateDemand: () => void;
  onSelectDemandForQuote: (demand: DemandListing) => void;
}

export const DemandMarketplace: React.FC<DemandMarketplaceProps> = ({
  onOpenCreateDemand,
  onSelectDemandForQuote,
}) => {
  const { demandListings, language, showToast } = useApp();
  const t = useT(language);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [selectedCommodity, setSelectedCommodity] = useState<'ALL' | 'chicken' | 'egg'>('ALL');

  const filteredDemands = demandListings
    .filter((d) => d.isActive)
    .filter((d) => {
      if (selectedDistrict !== 'ALL' && !d.location.district.toLowerCase().includes(selectedDistrict.toLowerCase())) {
        return false;
      }
      if (selectedCommodity !== 'ALL' && d.commodity !== selectedCommodity) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchBuyer = d.buyerName.toLowerCase().includes(q);
        const matchDist = d.location.district.toLowerCase().includes(q);
        const matchBreed = d.breedOrType.toLowerCase().includes(q);
        return matchBuyer || matchDist || matchBreed;
      }
      return true;
    });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
              {t.demandMarket}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-bold">
              {filteredDemands.length} Live Buy Requests
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Verified purchase requirements from wholesale traders, hotels, processing units, and retail chicken networks.
          </p>
        </div>

        <button
          onClick={onOpenCreateDemand}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/40 transition-all hover:scale-[1.02] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.createDemand} (Post Buy Order)</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search buyer name, breed, or location..."
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">📍 All Destination Districts</option>
            {AP_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedCommodity}
            onChange={(e) => setSelectedCommodity(e.target.value as any)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Commodities (Chicken & Eggs)</option>
            <option value="chicken">🐔 Broiler Chicken Demand</option>
            <option value="egg">🥚 Layer Egg Demand</option>
          </select>
        </div>
      </div>

      {/* Demand Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDemands.map((demand) => {
          const isChicken = demand.commodity === 'chicken';

          return (
            <div
              key={demand.id}
              className="bg-slate-900 rounded-2xl border border-slate-800/90 hover:border-cyan-500/50 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Header */}
                <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        {demand.breedOrType}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-300 bg-slate-800 px-1.5 py-0.5 rounded uppercase">
                        {demand.buyerRole}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-100 mt-1.5 line-clamp-1">
                      {demand.buyerName}
                    </h3>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span>
                        {demand.location.village}, {demand.location.district}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
                      <ShieldCheck className="w-3 h-3" />
                      KYC Verified
                    </span>
                  </div>
                </div>

                {/* Demand Metrics */}
                <div className="p-4 space-y-3">
                  <div className="flex items-baseline justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                        Target Max Price
                      </div>
                      <div className="text-xl font-black text-cyan-400 flex items-baseline gap-0.5">
                        <span>₹{demand.maxAcceptablePrice.toFixed(2)}</span>
                        <span className="text-xs font-normal text-slate-400">
                          {isChicken ? '/kg' : '/egg'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                        Quantity Required
                      </div>
                      <div className="text-base font-bold text-slate-100">
                        {demand.requiredQuantity.toLocaleString('en-IN')}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          {demand.quantityUnit}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {isChicken && (
                      <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                        <div className="text-slate-500 text-[10px]">Target Weight</div>
                        <div className="font-semibold text-slate-200 mt-0.5">
                          {demand.targetWeightKg} kg ({demand.weightRange})
                        </div>
                      </div>
                    )}

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Required Date</div>
                      <div className="font-semibold text-slate-200 mt-0.5 truncate">
                        {demand.requiredDate}
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Required Time</div>
                      <div className="font-semibold text-slate-200 mt-0.5 truncate">
                        {demand.requiredTime}
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Payment Terms</div>
                      <div className="font-semibold text-cyan-300 mt-0.5 truncate">
                        {demand.preferredPaymentType}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 text-slate-400">
                      <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                      <span>Active Buyer Demand</span>
                    </span>

                    <span className="flex items-center gap-1 text-cyan-400 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>Expires 10:00 PM</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast(`Demand link copied!`);
                  }}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onSelectDemandForQuote(demand)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-950/30 transition-all hover:scale-[1.01]"
                >
                  <span>Submit Supply Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
