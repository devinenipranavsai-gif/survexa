import React, { useState } from 'react';
import {
  X,
  Send,
  IndianRupee,
  Calendar,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { ChickenListing, EggListing, DemandListing, PaymentTerm } from '../types';

interface OfferModalProps {
  listing: ChickenListing | EggListing | DemandListing | null;
  listingType: 'chicken' | 'egg' | 'demand';
  isOpen: boolean;
  onClose: () => void;
}

export const OfferModal: React.FC<OfferModalProps> = ({
  listing,
  listingType,
  isOpen,
  onClose,
}) => {
  const { currentUser, sendOffer, language } = useApp();
  const t = useT(language);

  if (!isOpen || !listing) return null;

  const isChicken = listingType === 'chicken';
  const isEgg = listingType === 'egg';
  const isDemand = listingType === 'demand';

  const defaultQty = isChicken
    ? (listing as ChickenListing).availableBirdCount
    : isEgg
    ? (listing as EggListing).trayCount
    : (listing as DemandListing).requiredQuantity;

  const defaultPrice = isChicken
    ? (listing as ChickenListing).askingPricePerKg
    : isEgg
    ? (listing as EggListing).pricePerEgg
    : (listing as DemandListing).maxAcceptablePrice;

  const [quantity, setQuantity] = useState<number>(defaultQty);
  const [price, setPrice] = useState<number>(defaultPrice);
  const [pickupDate, setPickupDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [paymentTerm, setPaymentTerm] = useState<PaymentTerm>('Immediate UPI / Cash');
  const [creditDays, setCreditDays] = useState<number>(0);
  const [notes, setNotes] = useState<string>('');

  const receiverId = isDemand
    ? (listing as DemandListing).buyerId
    : isChicken
    ? (listing as ChickenListing).farmerId
    : (listing as EggListing).sellerId;

  const receiverName = isDemand
    ? (listing as DemandListing).buyerName
    : isChicken
    ? (listing as ChickenListing).farmerName
    : (listing as EggListing).sellerName;

  const receiverRole = isDemand
    ? (listing as DemandListing).buyerRole
    : isChicken
    ? 'farmer'
    : 'egg_trader';

  // Calculate estimated total
  const estimatedWeightPerBird = isChicken ? (listing as ChickenListing).avgLiveWeightKg || 2.2 : 1;
  const estimatedTotal = isChicken
    ? quantity * estimatedWeightPerBird * price
    : isEgg
    ? quantity * 30 * price
    : isDemand && (listing as DemandListing).commodity === 'chicken'
    ? quantity * 2.2 * price
    : quantity * price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendOffer({
      listingId: listing.id,
      listingType: isChicken ? 'chicken' : isEgg ? 'egg' : 'demand',
      receiverId,
      receiverName,
      receiverRole: receiverRole as any,
      offeredQuantity: Number(quantity),
      offeredPrice: Number(price),
      offeredPickupDate: pickupDate,
      offeredPaymentTerm: paymentTerm,
      creditDays: paymentTerm.includes('Credit') || paymentTerm.includes('Days') ? creditDays || 3 : 0,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-8">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Structured B2B Trade Offer
              </h3>
              <p className="text-xs text-slate-400">
                To: <strong className="text-slate-200">{receiverName}</strong> ({listing.id})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Target Listing Summary */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <div className="text-slate-400">Commodity / Breed</div>
              <div className="font-bold text-slate-200 mt-0.5">
                {isChicken
                  ? (listing as ChickenListing).breed
                  : isEgg
                  ? (listing as EggListing).eggType
                  : (listing as DemandListing).breedOrType}
              </div>
            </div>
            <div className="text-right">
              <div className="text-slate-400">Listed Base Rate</div>
              <div className="font-bold text-amber-400 mt-0.5">
                ₹{defaultPrice.toFixed(2)} {isChicken ? '/kg' : isEgg ? '/egg' : ''}
              </div>
            </div>
          </div>

          {/* Offer Quantity & Price Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Offered Quantity ({isChicken ? 'Birds' : isEgg ? 'Trays (30 eggs/tray)' : 'Units'})
              </label>
              <input
                type="number"
                min={100}
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-semibold focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Offered Price (₹ {isChicken ? 'per kg live' : isEgg ? 'per egg' : 'per unit'})
              </label>
              <input
                type="number"
                step="0.05"
                min={1}
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-bold focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Pickup Date & Payment Terms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Target Pickup Date
              </label>
              <input
                type="date"
                required
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 text-xs">
                Payment Terms
              </label>
              <select
                value={paymentTerm}
                onChange={(e) => {
                  const val = e.target.value as PaymentTerm;
                  setPaymentTerm(val);
                  if (val.includes('3 Days')) setCreditDays(3);
                  else if (val.includes('7 Days')) setCreditDays(7);
                  else if (val.includes('15 Days')) setCreditDays(15);
                  else setCreditDays(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Immediate UPI / Cash">Immediate UPI / Cash (0 days)</option>
                <option value="1 Day">1 Day Clearance</option>
                <option value="3 Days">3 Days Credit</option>
                <option value="7 Days">7 Days Credit</option>
                <option value="15 Days Credit">15 Days Credit</option>
              </select>
            </div>
          </div>

          {/* Notes / Special Instructions */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1 text-xs">
              Logistics or Quality Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 14ft Canter will arrive at 5:00 AM, payment after weighment..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 text-xs"
            />
          </div>

          {/* Estimated Total Valuation Box */}
          <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Estimated Trade Value</div>
              <div className="text-base sm:text-lg font-black text-amber-400">
                ₹{Math.round(estimatedTotal).toLocaleString('en-IN')}
              </div>
            </div>

            <div className="text-right text-[11px] text-slate-400">
              <span>Trade Score: </span>
              <strong className="text-emerald-400">{currentUser.tradeScore}/100</strong>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition-all hover:scale-[1.01]"
            >
              <Send className="w-4 h-4" />
              <span>Submit Binding Offer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
