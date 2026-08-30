import React, { useState } from 'react';
import {
  X,
  Scale,
  FileCheck,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TransactionRecord } from '../types';

interface DigitalWeighmentModalProps {
  transaction: TransactionRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalWeighmentModal: React.FC<DigitalWeighmentModalProps> = ({
  transaction,
  isOpen,
  onClose,
}) => {
  const { recordDigitalWeighment, currentUser, language } = useApp();

  if (!isOpen || !transaction) return null;

  const initialExpected = transaction.quantity * (transaction.commodity === 'chicken' ? 2.3 : 1);

  const [weighbridgeName, setWeighbridgeName] = useState('NH16 Highway Electronic Dharam Kanta, Vijayawada');
  const [slipNumber, setSlipNumber] = useState(`SLP-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  const [grossWeight, setGrossWeight] = useState<number>(38500);
  const [tareWeight, setTareWeight] = useState<number>(11100);
  const [mortalityCount, setMortalityCount] = useState<number>(12);
  const [mortalityWeightKg, setMortalityWeightKg] = useState<number>(26);
  const [rejectedCount, setRejectedCount] = useState<number>(8);
  const [rejectedWeightKg, setRejectedWeightKg] = useState<number>(18);
  const [slipPhotoUrl, setSlipPhotoUrl] = useState<string>('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400');

  // Calculations
  const netWeight = Math.max(0, grossWeight - tareWeight);
  const totalDeductions = mortalityWeightKg + rejectedWeightKg;
  const finalPayableWeight = Math.max(0, netWeight - totalDeductions);
  const finalPayableBirdCount = Math.max(0, transaction.quantity - mortalityCount - rejectedCount);
  const finalPayableAmount = Math.round(finalPayableWeight * transaction.agreedPrice);
  const weightDiff = netWeight - initialExpected;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordDigitalWeighment(transaction.id, {
      weighbridgeName,
      slipNumber,
      grossWeightKg: grossWeight,
      tareWeightKg: tareWeight,
      netWeightKg: netWeight,
      expectedWeightKg: initialExpected,
      weightDifferenceKg: weightDiff,
      totalLoadedBirdCount: transaction.quantity,
      mortalityBirdCount: mortalityCount,
      mortalityWeightKg,
      rejectedBirdCount: rejectedCount,
      rejectedWeightKg,
      finalPayableWeightKg: finalPayableWeight,
      finalPayableBirdCount,
      buyerVerified: true,
      sellerVerified: true,
      slipPhotoUrl,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Digital Weighbridge Slip Entry
              </h3>
              <p className="text-xs text-slate-400">
                Transaction: <strong className="text-amber-400 font-mono">{transaction.id}</strong>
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

        {/* Weighbridge Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Slip Header Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Weighbridge Name / Location
              </label>
              <input
                type="text"
                required
                value={weighbridgeName}
                onChange={(e) => setWeighbridgeName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Physical Slip Number
              </label>
              <input
                type="text"
                required
                value={slipNumber}
                onChange={(e) => setSlipNumber(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>
          </div>

          {/* Gross and Tare Weights */}
          <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Weighbridge Measurement</span>
              <span className="text-[10px] text-emerald-400 font-normal">Automated Net Compute</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Loaded Gross Weight (kg)</label>
                <input
                  type="number"
                  step="1"
                  required
                  value={grossWeight}
                  onChange={(e) => setGrossWeight(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 font-bold text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs mb-1">Vehicle Tare Weight (kg)</label>
                <input
                  type="number"
                  step="1"
                  required
                  value={tareWeight}
                  onChange={(e) => setTareWeight(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 font-bold text-sm"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-400">Calculated Net Live Weight:</span>
              <span className="text-base font-black text-slate-100 font-mono">
                {netWeight.toLocaleString('en-IN')} kg
              </span>
            </div>
          </div>

          {/* Mortality & Rejection Deductions */}
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2.5">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Transit Mortality & Quality Rejections
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Dead Birds Count</label>
                <input
                  type="number"
                  value={mortalityCount}
                  onChange={(e) => {
                    const c = Number(e.target.value);
                    setMortalityCount(c);
                    setMortalityWeightKg(Math.round(c * 2.2));
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Mortality Deduction (kg)</label>
                <input
                  type="number"
                  value={mortalityWeightKg}
                  onChange={(e) => setMortalityWeightKg(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-rose-400 font-bold text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Rejections / Defective</label>
                <input
                  type="number"
                  value={rejectedCount}
                  onChange={(e) => {
                    const c = Number(e.target.value);
                    setRejectedCount(c);
                    setRejectedWeightKg(Math.round(c * 2.2));
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Rejection Deduction (kg)</label>
                <input
                  type="number"
                  value={rejectedWeightKg}
                  onChange={(e) => setRejectedWeightKg(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-rose-400 font-bold text-xs"
                />
              </div>
            </div>
          </div>

          {/* Final Settlement Calculation Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/60 to-slate-950 border border-emerald-500/40 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Final Payable Net Weight:</span>
              <span className="font-bold text-slate-100 font-mono">
                {finalPayableWeight.toLocaleString('en-IN')} kg
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Agreed Locked Rate:</span>
              <span className="font-bold text-amber-400 font-mono">
                ₹{transaction.agreedPrice.toFixed(2)} / kg
              </span>
            </div>

            <div className="pt-2 border-t border-emerald-800/60 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">
                  Final Settlement Amount
                </div>
                <div className="text-xl font-black text-emerald-400">
                  ₹{finalPayableAmount.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950 px-2 py-1 rounded border border-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Mutual Verification
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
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
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50"
            >
              <FileCheck className="w-4 h-4" />
              <span>Lock Weighment Slip</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
