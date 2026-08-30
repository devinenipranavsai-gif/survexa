import React, { useState } from 'react';
import {
  X,
  Plus,
  Layers,
  MapPin,
  Calendar,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { ChickenBreed, PaymentTerm } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface AddChickenListingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddChickenListingModal: React.FC<AddChickenListingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addChickenListing, currentUser, language, showToast } = useApp();
  const t = useT(language);

  if (!isOpen) return null;

  const [breed, setBreed] = useState<ChickenBreed>('Cobb 430');
  const [availableBirdCount, setAvailableBirdCount] = useState<number>(5000);
  const [avgLiveWeightKg, setAvgLiveWeightKg] = useState<number>(2.25);
  const [birdAgeDays, setBirdAgeDays] = useState<number>(38);
  const [askingPricePerKg, setAskingPricePerKg] = useState<number>(124.0);
  const [pickupTimeWindow, setPickupTimeWindow] = useState('Tomorrow, 05:00 AM - 09:00 AM');
  const [preferredPaymentType, setPreferredPaymentType] = useState<PaymentTerm>('Immediate UPI / Cash');
  const [district, setDistrict] = useState(currentUser.location.district || 'Guntur');
  const [mandal, setMandal] = useState(currentUser.location.mandal || 'Tenali');
  const [village, setVillage] = useState(currentUser.location.village || 'Angalakuduru');
  const [farmName, setFarmName] = useState(currentUser.businessName || 'Suvrexa Model Farm');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightRange =
      avgLiveWeightKg < 1.8
        ? '1.5 - 1.8 kg'
        : avgLiveWeightKg < 2.2
        ? '1.8 - 2.2 kg'
        : avgLiveWeightKg < 2.5
        ? '2.2 - 2.5 kg'
        : '2.5+ kg';

    addChickenListing({
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmName,
      location: {
        state: 'Andhra Pradesh',
        district,
        mandal,
        village,
      },
      breed,
      availableBirdCount: Number(availableBirdCount),
      avgLiveWeightKg: Number(avgLiveWeightKg),
      weightRange,
      birdAgeDays: Number(birdAgeDays),
      askingPricePerKg: Number(askingPricePerKg),
      pickupTimeWindow,
      preferredPaymentType,
      verificationStatus: 'verified',
      lastVerifiedAt: 'Today, Just Now (Verified Lot)',
      photos: ['https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600'],
      isActive: true,
    });
    showToast('New broiler lot posted successfully to live marketplace!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Post Broiler Stock Lot
              </h3>
              <p className="text-xs text-slate-400">
                Direct sale to verified traders & chicken retail shops
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Farm Name & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Farm / Unit Name
              </label>
              <input
                type="text"
                required
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                District (Andhra Pradesh)
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              >
                {AP_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mandal and Village */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Mandal</label>
              <input
                type="text"
                required
                value={mandal}
                onChange={(e) => setMandal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Village / Landmark
              </label>
              <input
                type="text"
                required
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>
          </div>

          {/* Breed & Bird Count */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Breed</label>
              <select
                value={breed}
                onChange={(e) => setBreed(e.target.value as ChickenBreed)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              >
                <option value="Cobb 430">Cobb 430</option>
                <option value="Cobb 500">Cobb 500</option>
                <option value="Ross">Ross</option>
                <option value="Hubbard">Hubbard</option>
                <option value="Natukodi (Country)">Natukodi (Country)</option>
                <option value="Layer / Cull Bird">Layer / Cull Bird</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Available Birds Count
              </label>
              <input
                type="number"
                min={100}
                required
                value={availableBirdCount}
                onChange={(e) => setAvailableBirdCount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-bold focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>
          </div>

          {/* Avg Weight & Age */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Avg Live Weight (kg)
              </label>
              <input
                type="number"
                step="0.05"
                min={1}
                required
                value={avgLiveWeightKg}
                onChange={(e) => setAvgLiveWeightKg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-bold focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Bird Age (Days in shed)
              </label>
              <input
                type="number"
                min={20}
                required
                value={birdAgeDays}
                onChange={(e) => setBirdAgeDays(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>
          </div>

          {/* Asking Price & Payment terms */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Asking Price (₹ / kg live)
              </label>
              <input
                type="number"
                step="0.1"
                min={50}
                required
                value={askingPricePerKg}
                onChange={(e) => setAskingPricePerKg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 font-bold text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Payment Terms
              </label>
              <select
                value={preferredPaymentType}
                onChange={(e) => setPreferredPaymentType(e.target.value as PaymentTerm)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              >
                <option value="Immediate UPI / Cash">Immediate UPI / Cash</option>
                <option value="1 Day">1 Day Clearance</option>
                <option value="3 Days">3 Days Credit</option>
                <option value="7 Days">7 Days Credit</option>
              </select>
            </div>
          </div>

          {/* Pickup Window */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Pickup Time Window
            </label>
            <input
              type="text"
              required
              value={pickupTimeWindow}
              onChange={(e) => setPickupTimeWindow(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
            />
          </div>

          {/* Estimated Lot Value Card */}
          <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between text-xs">
            <div>
              <div className="text-slate-400 font-medium">Estimated Lot Valuation:</div>
              <div className="text-base font-black text-emerald-400">
                ₹{Math.round(availableBirdCount * avgLiveWeightKg * askingPricePerKg).toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right text-slate-400">
              <span>Total Tonnage: </span>
              <strong className="text-slate-100">
                {((availableBirdCount * avgLiveWeightKg) / 1000).toFixed(2)} MT
              </strong>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/40"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Stock to AP Network</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
