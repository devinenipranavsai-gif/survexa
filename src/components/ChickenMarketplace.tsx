import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  ShieldCheck,
  Clock,
  MapPin,
  Calendar,
  Layers,
  Scale,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { ChickenListing, ChickenBreed, PaymentTerm } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface ChickenMarketplaceProps {
  onOpenAddListing: () => void;
  onSelectListingForOffer: (listing: ChickenListing) => void;
  initialDistrictFilter?: string;
}

export const ChickenMarketplace: React.FC<ChickenMarketplaceProps> = ({
  onOpenAddListing,
  onSelectListingForOffer,
  initialDistrictFilter,
}) => {
  const { chickenListings, currentUser, language, showToast } = useApp();
  const t = useT(language);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(initialDistrictFilter || 'ALL');
  const [selectedBreed, setSelectedBreed] = useState<string>('ALL');
  const [selectedPaymentTerm, setSelectedPaymentTerm] = useState<string>('ALL');
  const [minWeight, setMinWeight] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'weight' | 'match'>('match');

  const breeds: ChickenBreed[] = [
    'Cobb 430',
    'Cobb 500',
    'Ross',
    'Hubbard',
    'Natukodi (Country)',
    'Layer / Cull Bird',
  ];

  const paymentTerms: PaymentTerm[] = [
    'Immediate UPI / Cash',
    '1 Day',
    '3 Days',
    '7 Days',
    '15 Days Credit',
  ];

  // Dynamic Matching Score Engine
  const calculateMatchScore = (listing: ChickenListing): number => {
    let score = 88;
    if (listing.verificationStatus === 'verified') score += 5;
    if (currentUser.location.district === listing.location.district) score += 5;
    if (listing.preferredPaymentType === 'Immediate UPI / Cash') score += 2;
    return Math.min(99, score);
  };

  const filteredListings = chickenListings
    .filter((l) => l.isActive)
    .filter((l) => {
      if (selectedDistrict !== 'ALL' && !l.location.district.toLowerCase().includes(selectedDistrict.toLowerCase())) {
        return false;
      }
      if (selectedBreed !== 'ALL' && l.breed !== selectedBreed) {
        return false;
      }
      if (selectedPaymentTerm !== 'ALL' && l.preferredPaymentType !== selectedPaymentTerm) {
        return false;
      }
      if (minWeight > 0 && l.avgLiveWeightKg < minWeight) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = l.farmerName.toLowerCase().includes(q);
        const matchFarm = l.farmName.toLowerCase().includes(q);
        const matchDist = l.location.district.toLowerCase().includes(q);
        const matchMandal = l.location.mandal.toLowerCase().includes(q);
        const matchBreed = l.breed.toLowerCase().includes(q);
        return matchName || matchFarm || matchDist || matchMandal || matchBreed;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.askingPricePerKg - b.askingPricePerKg;
      if (sortBy === 'price_desc') return b.askingPricePerKg - a.askingPricePerKg;
      if (sortBy === 'weight') return b.avgLiveWeightKg - a.avgLiveWeightKg;
      return calculateMatchScore(b) - calculateMatchScore(a);
    });

  return (
    <div className="space-y-6">
      {/* Top Action Bar & Hero */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
              {t.chickenMarket}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold">
              {filteredListings.length} Active Lots
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Browse verified live broiler & country chicken farm lots with digital weighbridge guarantee.
          </p>
        </div>

        <button
          onClick={onOpenAddListing}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.postStock} (Post Broiler Stock)</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-3 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* District Selector */}
          <div>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">📍 {t.allDistricts} (AP & States)</option>
              {AP_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* Breed Selector */}
          <div>
            <select
              value={selectedBreed}
              onChange={(e) => setSelectedBreed(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="ALL">🐔 {t.allBreeds}</option>
              {breeds.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Secondary Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Payment Terms Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Payment:</span>
              <select
                value={selectedPaymentTerm}
                onChange={(e) => setSelectedPaymentTerm(e.target.value)}
                className="bg-slate-950 border border-slate-700/60 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none"
              >
                <option value="ALL">All Terms</option>
                {paymentTerms.map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </select>
            </div>

            {/* Min Weight Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Min Weight:</span>
              <select
                value={minWeight}
                onChange={(e) => setMinWeight(Number(e.target.value))}
                className="bg-slate-950 border border-slate-700/60 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none"
              >
                <option value={0}>Any Weight</option>
                <option value={1.5}>&gt; 1.5 kg</option>
                <option value={2.0}>&gt; 2.0 kg (Prime)</option>
                <option value={2.3}>&gt; 2.3 kg (Heavy)</option>
              </select>
            </div>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-700/60 rounded-lg px-2 py-1 text-xs text-amber-400 font-semibold focus:outline-none"
            >
              <option value="match">⭐ Smart Match %</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="weight">Live Weight: High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Chicken Listings */}
      {filteredListings.length === 0 ? (
        <div className="p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800">
          <Layers className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-300">No matching supply lots found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            Try adjusting your search query, district filter, or breed criteria to discover active farm stock.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDistrict('ALL');
              setSelectedBreed('ALL');
              setSelectedPaymentTerm('ALL');
            }}
            className="mt-4 px-3 py-1.5 rounded-lg bg-slate-800 text-amber-400 text-xs font-semibold hover:bg-slate-700"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredListings.map((listing) => {
            const matchScore = calculateMatchScore(listing);
            const isNatukodi = listing.breed.includes('Natukodi');

            return (
              <div
                key={listing.id}
                className="bg-slate-900 rounded-2xl border border-slate-800/90 hover:border-amber-500/50 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Top Header Card */}
                  <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                            isNatukodi
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {listing.breed}
                        </span>
                        {listing.verificationStatus === 'verified' && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
                            <ShieldCheck className="w-3 h-3" />
                            Verified Lot
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-slate-100 mt-1.5 line-clamp-1">
                        {listing.farmName}
                      </h3>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                        <span>
                          {listing.location.village}, {listing.location.mandal}, {listing.location.district}
                        </span>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="text-right shrink-0">
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                        Match
                      </div>
                      <div className="text-sm font-black text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded-lg border border-amber-700/50 shadow-sm">
                        {matchScore}%
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Key Metrics Block */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-baseline justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                          {t.askingPrice}
                        </div>
                        <div className="text-xl font-black text-emerald-400 flex items-baseline gap-0.5">
                          <span>₹{listing.askingPricePerKg.toFixed(2)}</span>
                          <span className="text-xs font-normal text-slate-400">/kg live</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                          Available Birds
                        </div>
                        <div className="text-base font-bold text-slate-100">
                          {listing.availableBirdCount.toLocaleString('en-IN')}{' '}
                          <span className="text-xs font-normal text-slate-400">birds</span>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Specifications Grid */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                        <div className="text-slate-500 text-[10px]">Avg Live Weight</div>
                        <div className="font-semibold text-slate-200 mt-0.5">
                          {listing.avgLiveWeightKg} kg ({listing.weightRange})
                        </div>
                      </div>

                      <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                        <div className="text-slate-500 text-[10px]">Bird Age / Shed</div>
                        <div className="font-semibold text-slate-200 mt-0.5">
                          {listing.birdAgeDays} days old
                        </div>
                      </div>

                      <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                        <div className="text-slate-500 text-[10px]">Payment Terms</div>
                        <div className="font-semibold text-amber-300 mt-0.5 truncate">
                          {listing.preferredPaymentType}
                        </div>
                      </div>

                      <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                        <div className="text-slate-500 text-[10px]">Pickup Window</div>
                        <div className="font-semibold text-slate-200 mt-0.5 truncate">
                          {listing.pickupTimeWindow}
                        </div>
                      </div>
                    </div>

                    {/* Verification Timestamps & Expiry Guarantee */}
                    <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1 text-slate-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{listing.lastVerifiedAt}</span>
                      </span>

                      <span className="flex items-center gap-1 text-amber-400/90 font-medium">
                        <Clock className="w-3 h-3" />
                        <span>Expires 08:00 PM</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer CTAs */}
                <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      showToast(`Listing ${listing.id} link copied!`);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                    title="Share listing"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectListingForOffer(listing)}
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
      )}
    </div>
  );
};
