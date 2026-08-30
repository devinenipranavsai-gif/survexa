import React, { useState } from 'react';
import {
  X,
  AlertTriangle,
  FileWarning,
  Send,
  ShieldAlert,
  Camera,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TransactionRecord, DisputeCategory } from '../types';

interface DisputeModalProps {
  transaction: TransactionRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DisputeModal: React.FC<DisputeModalProps> = ({
  transaction,
  isOpen,
  onClose,
}) => {
  const { fileDispute, currentUser } = useApp();

  if (!isOpen || !transaction) return null;

  const [category, setCategory] = useState<DisputeCategory>('weight_mismatch');
  const [description, setDescription] = useState('');
  const [claimedDeductionAmount, setClaimedDeductionAmount] = useState<number>(15000);
  const [photoUrl, setPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400'
  );

  const againstUserId = currentUser.id === transaction.buyerId ? transaction.sellerId : transaction.buyerId;
  const againstUserName = currentUser.id === transaction.buyerId ? transaction.sellerName : transaction.buyerName;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fileDispute({
      transactionId: transaction.id,
      againstUserId,
      againstUserName,
      category,
      description,
      claimedDeductionAmount: Number(claimedDeductionAmount),
      evidencePhotos: [photoUrl],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-6">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-950/50 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Raise Trade Dispute / Arbitration
              </h3>
              <p className="text-xs text-slate-400">
                Transaction: <strong className="text-slate-200">{transaction.id}</strong>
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

        {/* Dispute Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Dispute Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DisputeCategory)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-rose-500 text-xs"
            >
              <option value="weight_mismatch">⚖️ Weight Mismatch / Weighbridge Discrepancy</option>
              <option value="excessive_mortality">⚠️ Excessive Transit Mortality (&gt;2% threshold)</option>
              <option value="disease_quality">🩺 Disease / Quality / Bird Size Issue</option>
              <option value="payment_default">💳 Payment Non-Receipt / Delayed Default</option>
              <option value="logistics_delay">🚛 Vehicle Delay / Driver No-Show</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Claimed Deduction / Adjustment (₹)
            </label>
            <input
              type="number"
              required
              value={claimedDeductionAmount}
              onChange={(e) => setClaimedDeductionAmount(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-rose-400 font-bold focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Description & Specific Facts
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe exact weighbridge variance, dead bird count during unloading, or payment issue..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500 text-xs"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Evidence Photo URL (Weighment slip, unloading video)
            </label>
            <input
              type="text"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-rose-500 text-xs"
            />
          </div>

          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-[11px] text-rose-300 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <div>
              Platform administrators will hold payment escrow and arbitrate within 4 business hours based on timestamped digital weighment telemetry.
            </div>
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
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-950/40"
            >
              <Send className="w-4 h-4" />
              <span>Submit Dispute</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
