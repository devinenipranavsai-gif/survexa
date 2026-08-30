import React, { useState } from 'react';
import {
  X,
  Sparkles,
  TrendingUp,
  Scale,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Layers,
  ArrowRight,
  DollarSign,
  Cpu,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';

interface AIPriceAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIPriceAdvisorModal: React.FC<AIPriceAdvisorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language } = useApp();
  const t = useT(language);

  const [district, setDistrict] = useState('Guntur');
  const [currentBirdWeight, setCurrentBirdWeight] = useState<number>(2.05);
  const [currentBirdAge, setCurrentBirdAge] = useState<number>(36);
  const [feedCostPerKg, setFeedCostPerKg] = useState<number>(38.5);

  if (!isOpen) return null;

  // AI Advisory computations
  const expectedGainPerDay = 0.085; // 85g per day
  const dailyFeedConsumptionPerBird = 0.16; // 160g feed
  const dailyFeedCostPerBird = dailyFeedConsumptionPerBird * feedCostPerKg; // ~₹6.16

  const projectedRateDay38 = 126.0; // ₹/kg
  const projectedWeightDay38 = currentBirdWeight + (38 - currentBirdAge) * expectedGainPerDay; // ~2.22kg
  const revenueDay38 = projectedWeightDay38 * projectedRateDay38;
  const currentRevenue = currentBirdWeight * 123.5;
  const netMarginalProfitPerBird = revenueDay38 - currentRevenue - (38 - currentBirdAge) * dailyFeedCostPerBird;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                AI Poultry Market Advisor & Forecaster
              </h3>
              <p className="text-xs text-slate-400">
                Predictive price optimization, feed conversion ratio, and optimal harvest windows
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

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Farm Input Parameters */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-amber-400" />
              <span>Shed Simulation Parameters</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Current Bird Weight (kg)</label>
                <input
                  type="number"
                  step="0.05"
                  value={currentBirdWeight}
                  onChange={(e) => setCurrentBirdWeight(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[11px] mb-1">Current Age (Days)</label>
                <input
                  type="number"
                  value={currentBirdAge}
                  onChange={(e) => setCurrentBirdAge(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 font-bold"
                />
              </div>
            </div>
          </div>

          {/* AI Recommendation Highlight */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/50 via-slate-950 to-slate-950 border border-amber-500/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Optimal Harvest Recommendation</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                HIGH CONFIDENCE (93%)
              </span>
            </div>

            <h4 className="text-base font-black text-slate-100">
              Hold for 2 Days (Harvest at Day 38 / 2.22 kg)
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              Andhra Pradesh festive demand in Guntur, Krishna, and East Godavari will tighten live bird supply over the next 48 hours. Expected price movement: <strong className="text-emerald-400">₹123.50 ➔ ₹126.00 / kg</strong>.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-amber-800/40 text-xs">
              <div>
                <span className="text-slate-400 text-[10px]">Net Extra Margin:</span>
                <div className="font-bold text-emerald-400 text-sm">
                  + ₹{netMarginalProfitPerBird.toFixed(2)} / bird
                </div>
              </div>
              <div>
                <span className="text-slate-400 text-[10px]">On 5,000 Bird Flock:</span>
                <div className="font-bold text-amber-300 text-sm">
                  + ₹{Math.round(netMarginalProfitPerBird * 5000).toLocaleString('en-IN')} gain
                </div>
              </div>
            </div>
          </div>

          {/* Market Insight Breakdown */}
          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Feed Conversion Ratio (FCR):</strong> Projected at 1.58. Holding beyond Day 40 will reduce margin due to high feed consumption per gram gained.
              </span>
            </div>

            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                <strong>Wholesale Demand:</strong> 14 verified traders in Vijayawada & Guntur currently searching for 2.2+ kg birds.
              </span>
            </div>
          </div>

          {/* Close button */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-950/40"
            >
              Got it, Close Advisor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
