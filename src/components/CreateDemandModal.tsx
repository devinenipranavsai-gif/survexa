import React, { useState } from 'react';
import {
  X,
  Plus,
  ShoppingBag,
  MapPin,
  Calendar,
  IndianRupee,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { PaymentTerm } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface CreateDemandModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateDemandModal: React.FC<CreateDemandModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addDemandListing, currentUser, language, showToast } = useApp();
  const t = useT(language);

  if (!isOpen) return null;

  const [commodity, setCommodity] = useState<'chicken' | 'egg'>('chicken');
  const [breedOrType, setBreedOrType] = useState('Cobb 430 Broiler');
  const [requiredQuantity, setRequiredQuantity] = useState<number>(3000);
  const [targetWeightKg, setTargetWeightKg] = useState<number>(2.2);
  const [maxAcceptablePrice, setMaxAcceptablePrice] = useState<number>(124.5);
  const [requiredDate, setRequiredDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [requiredTime, setRequiredTime] = useState('Early Morning (05:00 AM - 08:00 AM)');
  const [preferredPaymentType, setPreferredPaymentType] = useState<PaymentTerm>('Immediate UPI / Cash');
  const [district, setDistrict] = useState(currentUser.location.district || 'Guntur');
  const [mandal, setMandal] = useState(currentUser.location.mandal || 'Guntur City');
  const [village, setVillage] = useState(currentUser.location.village || 'Auto Nagar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDemandListing({
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerRole: currentUser.role,
      location: {
        state: 'Andhra Pradesh',
        district,
        mandal,
        village,
      },
      commodity,
      breedOrType,
      requiredQuantity: Number(requiredQuantity),
      quantityUnit: commodity === 'chicken' ? 'birds' : 'trays',
      targetWeightKg: commodity === 'chicken' ? Number(targetWeightKg) : undefined,
      weightRange: commodity === 'chicken' ? '2.0 - 2.4 kg' : undefined,
      maxAcceptablePrice: Number(maxAcceptablePrice),
      requiredDate,
      requiredTime,
      preferredPaymentType,
      isActive: true,
    });
    showToast('Buy Tender order posted to live marketplace!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Post B2B Buy Tender / Demand
              </h3>
              <p className="text-xs text-slate-400">
                Receive quotes directly from verified poultry & layer farms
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
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Commodity</label>
              <select
                value={commodity}
                onChange={(e) => {
                  const val = e.target.value as 'chicken' | 'egg';
                  setCommodity(val);
                  setBreedOrType(val === 'chicken' ? 'Cobb 430 Broiler' : 'White Commercial Eggs');
                  setMaxAcceptablePrice(val === 'chicken' ? 124.5 : 5.15);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
              >
                <option value="chicken">🐔 Broiler Chicken</option>
                <option value="egg">🥚 Commercial Eggs</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Breed / Specification
              </label>
              <input
                type="text"
                required
                value={breedOrType}
                onChange={(e) => setBreedOrType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Required Quantity ({commodity === 'chicken' ? 'Birds' : 'Trays'})
              </label>
              <input
                type="number"
                min={100}
                required
                value={requiredQuantity}
                onChange={(e) => setRequiredQuantity(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-bold focus:outline-none focus:border-cyan-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Max Acceptable Price (₹ {commodity === 'chicken' ? '/kg' : '/egg'})
              </label>
              <input
                type="number"
                step="0.05"
                required
                value={maxAcceptablePrice}
                onChange={(e) => setMaxAcceptablePrice(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-cyan-400 font-bold text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {commodity === 'chicken' && (
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Target Live Weight (kg / bird)
              </label>
              <input
                type="number"
                step="0.05"
                value={targetWeightKg}
                onChange={(e) => setTargetWeightKg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 text-xs"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Destination District
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 text-xs"
              >
                {AP_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Required Delivery Date
              </label>
              <input
                type="date"
                required
                value={requiredDate}
                onChange={(e) => setRequiredDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Delivery Timing / Unloading Window
            </label>
            <input
              type="text"
              value={requiredTime}
              onChange={(e) => setRequiredTime(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 text-xs"
            />
          </div>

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
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-950/40"
            >
              <Plus className="w-4 h-4" />
              <span>Broadcast Buy Tender</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
