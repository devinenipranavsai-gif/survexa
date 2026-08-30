import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Send,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TransactionRecord } from '../types';

interface RatingModalProps {
  transaction: TransactionRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({
  transaction,
  isOpen,
  onClose,
}) => {
  const { addRating, currentUser } = useApp();

  if (!isOpen || !transaction) return null;

  const [rating, setRating] = useState(5);
  const [productAccuracyRating, setProductAccuracyRating] = useState(5);
  const [weightHonestyRating, setWeightHonestyRating] = useState(5);
  const [paymentPromptnessRating, setPaymentPromptnessRating] = useState(5);
  const [communicationRating, setCommunicationRating] = useState(5);
  const [reviewText, setReviewText] = useState(
    'Excellent transaction. Accurate live weights, healthy birds, and prompt digital payment.'
  );

  const ratedUserId = currentUser.id === transaction.buyerId ? transaction.sellerId : transaction.buyerId;
  const ratedUserName = currentUser.id === transaction.buyerId ? transaction.sellerName : transaction.buyerName;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRating({
      transactionId: transaction.id,
      ratedUserId,
      ratedUserName,
      rating,
      productAccuracyRating,
      weightHonestyRating,
      paymentPromptnessRating,
      communicationRating,
      reviewText,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-6">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Star className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Verified Trade Rating & Feedback
              </h3>
              <p className="text-xs text-slate-400">
                Counterparty: <strong className="text-slate-200">{ratedUserName}</strong>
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

        {/* Rating Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Overall Star Rating */}
          <div className="text-center py-2 bg-slate-950/70 rounded-xl border border-slate-800">
            <div className="text-xs font-semibold text-slate-300 mb-1.5">Overall Experience</div>
            <div className="flex items-center justify-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-600 stroke-slate-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Ratings Grid */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-xs">⚖️ Weight Honesty:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setWeightHonestyRating(s)}
                    className={`w-6 h-6 rounded text-[11px] font-bold ${
                      s <= weightHonestyRating
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-xs">🐔 Bird / Egg Quality:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setProductAccuracyRating(s)}
                    className={`w-6 h-6 rounded text-[11px] font-bold ${
                      s <= productAccuracyRating
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-xs">💳 Payment Reliability:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setPaymentPromptnessRating(s)}
                    className={`w-6 h-6 rounded text-[11px] font-bold ${
                      s <= paymentPromptnessRating
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Written Trade Review
            </label>
            <textarea
              required
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 text-xs"
            />
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-[11px] text-emerald-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>This rating directly updates the counterparty's public Suvrexa Trade Score.</span>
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
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
            >
              <Send className="w-4 h-4" />
              <span>Submit Rating</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
