import React, { useState } from 'react';
import {
  Search,
  Plus,
  ShieldCheck,
  Clock,
  MapPin,
  Calendar,
  Store,
  ArrowRight,
  CheckCircle2,
  Share2,
  Package,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { EggListing, EggType } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface EggMarketplaceProps {
  onOpenAddEggListing: () => void;
  onSelectEggListingForOffer: (listing: EggListing) => void;
}

export const EggMarketplace: React.FC<EggMarketplaceProps> = ({
  onOpenAddEggListing,
  onSelectEggListingForOffer,
}) => {
  const { eggListings, language, showToast } = useApp();
  const t = useT(language);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const eggTypes: EggType[] = [
    'White Commercial',
    'Brown Farm',
    'Country / Free Range',
    'Hatching',
  ];

  const filteredListings = eggListings
    .filter((l) => l.isActive)
    .filter((l) => {
      if (selectedDistrict !== 'ALL' && !l.location.district.toLowerCase().includes(selectedDistrict.toLowerCase())) {
        return false;
      }
      if (selectedType !== 'ALL' && l.eggType !== selectedType) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = l.sellerName.toLowerCase().includes(q);
        const matchFarm = l.farmName.toLowerCase().includes(q);
        const matchDist = l.location.district.toLowerCase().includes(q);
        const matchType = l.eggType.toLowerCase().includes(q);
        return matchName || matchFarm || matchDist || matchType;
      }
      return true;
    });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
              {t.eggMarket}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 text-xs font-bold">
              {filteredListings.length} Active Layer Lots
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Standardized wholesale egg trading with NECC daily benchmark, verified tray grading, and breakage allowances.
          </p>
        </div>

        <button
          onClick={onOpenAddEggListing}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition-all hover:scale-[1.02] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Post Egg Stock (Trays/Cartons)</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search egg seller, farm or district..."
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">📍 All Districts & Hubs</option>
            {AP_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">🥚 All Egg Types</option>
            {eggTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Egg Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredListings.map((listing) => {
          return (
            <div
              key={listing.id}
              className="bg-slate-900 rounded-2xl border border-slate-800/90 hover:border-amber-500/50 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Header */}
                <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {listing.eggType}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-300 bg-slate-800 px-1.5 py-0.5 rounded">
                        Grade {listing.grade}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-100 mt-1.5 line-clamp-1">
                      {listing.farmName}
                    </h3>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>
                        {listing.location.village}, {listing.location.district}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
                      <ShieldCheck className="w-3 h-3" />
                      NECC Graded
                    </span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="p-4 space-y-3">
                  <div className="flex items-baseline justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                        Unit Price
                      </div>
                      <div className="text-xl font-black text-amber-400 flex items-baseline gap-0.5">
                        <span>₹{listing.pricePerEgg.toFixed(2)}</span>
                        <span className="text-xs font-normal text-slate-400">/egg</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        (₹{listing.pricePerTray.toFixed(1)} / tray of 30)
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                        Available Stock
                      </div>
                      <div className="text-base font-bold text-slate-100">
                        {listing.trayCount.toLocaleString('en-IN')}{' '}
                        <span className="text-xs font-normal text-slate-400">trays</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {listing.totalEggCount.toLocaleString('en-IN')} total eggs
                      </div>
                    </div>
                  </div>

                  {/* Egg Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Egg Size</div>
                      <div className="font-semibold text-slate-200 mt-0.5">{listing.size}</div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Breakage Allowance</div>
                      <div className="font-semibold text-slate-200 mt-0.5">
                        {listing.breakageAllowancePct}% standard
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Production Date</div>
                      <div className="font-semibold text-slate-200 mt-0.5">
                        {listing.productionDate}
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                      <div className="text-slate-500 text-[10px]">Payment Terms</div>
                      <div className="font-semibold text-amber-300 mt-0.5 truncate">
                        {listing.preferredPaymentType}
                      </div>
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 text-slate-400">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span>{listing.lastVerifiedAt}</span>
                    </span>

                    <span className="flex items-center gap-1 text-amber-400/90 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>Active</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast(`Egg listing ${listing.id} link copied!`);
                  }}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onSelectEggListingForOffer(listing)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-950/30 transition-all hover:scale-[1.01]"
                >
                  <span>{t.makeOffer} / Quoting</span>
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
