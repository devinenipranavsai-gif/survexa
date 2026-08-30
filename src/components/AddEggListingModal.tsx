import React, { useState } from 'react';
import {
  X,
  Plus,
  Store,
  MapPin,
  Calendar,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { EggType, EggSize, EggGrade, PaymentTerm } from '../types';
import { AP_DISTRICTS } from '../data/mockData';

interface AddEggListingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddEggListingModal: React.FC<AddEggListingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addEggListing, currentUser, language, showToast } = useApp();
  const t = useT(language);

  if (!isOpen) return null;

  const [eggType, setEggType] = useState<EggType>('White Commercial');
  const [trayCount, setTrayCount] = useState<number>(3000);
  const [size, setSize] = useState<EggSize>('Medium');
  const [grade, setGrade] = useState<EggGrade>('A');
  const [pricePerEgg, setPricePerEgg] = useState<number>(5.15);
  const [breakageAllowancePct, setBreakageAllowancePct] = useState<number>(0.5);
  const [preferredPaymentType, setPreferredPaymentType] = useState<PaymentTerm>('Immediate UPI / Cash');
  const [district, setDistrict] = useState(currentUser.location.district || 'East Godavari');
  const [mandal, setMandal] = useState(currentUser.location.mandal || 'Rajahmundry');
  const [village, setVillage] = useState(currentUser.location.village || 'Kadiyam');
  const [farmName, setFarmName] = useState(currentUser.businessName || 'Godavari Commercial Layers');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalEggs = trayCount * 30;
    const pricePerTray = pricePerEgg * 30;

    addEggListing({
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      farmName,
      location: {
        state: 'Andhra Pradesh',
        district,
        mandal,
        village,
      },
      eggType,
      trayCount: Number(trayCount),
      totalEggCount: totalEggs,
      size,
      grade,
      productionDate: new Date().toISOString().split('T')[0],
      pricePerEgg: Number(pricePerEgg),
      pricePerTray,
      breakageAllowancePct: Number(breakageAllowancePct),
      preferredPaymentType,
      verificationStatus: 'verified',
      lastVerifiedAt: 'Today, Just Now',
      isActive: true,
    });
    showToast('New egg lot published successfully to the marketplace!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Post Wholesale Egg Stock Lot
              </h3>
              <p className="text-xs text-slate-400">
                Layer farm direct wholesale supply with NECC benchmark pricing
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Layer Farm Name
              </label>
              <input
                type="text"
                required
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                District (Andhra Pradesh)
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 text-xs"
              >
                {AP_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Egg Type</label>
              <select
                value={eggType}
                onChange={(e) => setEggType(e.target.value as EggType)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500 text-xs"
              >
                <option value="White Commercial">White Commercial</option>
                <option value="Brown Farm">Brown Farm</option>
                <option value="Country / Free Range">Country / Free Range</option>
                <option value="Hatching">Hatching</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Available Trays (30 eggs/tray)
              </label>
              <input
                type="number"
                min={100}
                required
                value={trayCount}
                onChange={(e) => setTrayCount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-bold focus:outline-none focus:border-amber-500 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Size</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as EggSize)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-slate-200 text-xs"
              >
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
                <option value="Extra Large">Extra Large</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">Grade</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value as EggGrade)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-slate-200 text-xs"
              >
                <option value="A">Grade A (Export)</option>
                <option value="B">Grade B (Standard)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Breakage %
              </label>
              <input
                type="number"
                step="0.1"
                value={breakageAllowancePct}
                onChange={(e) => setBreakageAllowancePct(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Price (₹ / per single egg)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={pricePerEgg}
                onChange={(e) => setPricePerEgg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 font-bold text-sm focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Payment Terms
              </label>
              <select
                value={preferredPaymentType}
                onChange={(e) => setPreferredPaymentType(e.target.value as PaymentTerm)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 text-xs"
              >
                <option value="Immediate UPI / Cash">Immediate UPI / Cash</option>
                <option value="1 Day">1 Day Clearance</option>
                <option value="3 Days">3 Days Credit</option>
                <option value="7 Days">7 Days Credit</option>
              </select>
            </div>
          </div>

          {/* Valuation Card */}
          <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between text-xs">
            <div>
              <div className="text-slate-400 font-medium">Total Lot Valuation:</div>
              <div className="text-base font-black text-amber-400">
                ₹{Math.round(trayCount * 30 * pricePerEgg).toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right text-slate-400">
              <span>Total Quantity: </span>
              <strong className="text-slate-100">
                {(trayCount * 30).toLocaleString()} Eggs ({trayCount} Trays)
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
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-amber-950/40"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Egg Stock</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
