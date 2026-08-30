import React, { useState } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  Scale,
  CreditCard,
  Layers,
  ArrowRight,
  Eye,
  Search,
  Filter,
  ShieldCheck,
  Building,
  Check,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { TransactionRecord, OfferRecord } from '../types';

interface TransactionsViewProps {
  onSelectTransaction: (tx: TransactionRecord) => void;
  onOpenWeighment: (tx: TransactionRecord) => void;
  onOpenInvoice: (tx: TransactionRecord) => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  onSelectTransaction,
  onOpenWeighment,
  onOpenInvoice,
}) => {
  const { transactions, offers, currentUser, acceptOffer, rejectOffer, language } = useApp();
  const t = useT(language);

  const [activeTab, setActiveTab] = useState<'active' | 'offers' | 'history'>('active');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter transactions relevant to current user
  const userTransactions = transactions.filter((tx) => {
    if (currentUser.role === 'admin') return true;
    return tx.buyerId === currentUser.id || tx.sellerId === currentUser.id;
  });

  const activeOrders = userTransactions.filter(
    (tx) => tx.currentStage !== 'TRANSACTION_CLOSED' && tx.status !== 'COMPLETED' && tx.status !== 'CANCELLED'
  );

  const completedOrders = userTransactions.filter(
    (tx) => tx.currentStage === 'TRANSACTION_CLOSED' || tx.status === 'COMPLETED'
  );

  // Filter incoming and outgoing offers
  const incomingOffers = offers.filter((o) => {
    if (currentUser.role === 'admin') return true;
    return o.receiverId === currentUser.id && o.status === 'PENDING';
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
              {t.transactions} & Orders
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 text-xs font-bold">
              {activeOrders.length} In-Flight Trades
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            End-to-end B2B trade execution tracking from binding offer lock to weighbridge settlement and digital invoicing.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'active'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Active Trades ({activeOrders.length})
          </button>

          <button
            onClick={() => setActiveTab('offers')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
              activeTab === 'offers'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Offers & Bids</span>
            {incomingOffers.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.2 bg-rose-500 text-white rounded-full text-[10px]">
                {incomingOffers.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'history'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Trade Archive ({completedOrders.length})
          </button>
        </div>
      </div>

      {/* Offers Tab */}
      {activeTab === 'offers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">
              Pending Offers Requiring Confirmation ({incomingOffers.length})
            </h3>
            <span className="text-xs text-slate-500">Binding upon acceptance</span>
          </div>

          {incomingOffers.length === 0 ? (
            <div className="p-8 text-center bg-slate-900/40 rounded-2xl border border-slate-800">
              <Clock className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-400">No pending offers at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {incomingOffers.map((offer) => {
                const totalVal = offer.offeredQuantity * offer.offeredPrice * 2.2;
                return (
                  <div
                    key={offer.id}
                    className="bg-slate-900 rounded-2xl border border-slate-800 p-4 space-y-3 shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs font-bold text-amber-400">
                          {offer.senderRole.toUpperCase()} OFFER
                        </div>
                        <div className="text-sm font-bold text-slate-100 mt-0.5">
                          {offer.senderName}
                        </div>
                        <div className="text-xs text-slate-400">Ref Lot: {offer.listingId}</div>
                      </div>

                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                        {offer.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                      <div>
                        <span className="text-slate-500 text-[10px]">Offered Rate:</span>
                        <div className="font-bold text-emerald-400 text-sm">
                          ₹{offer.offeredPrice.toFixed(2)} /kg
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px]">Quantity:</span>
                        <div className="font-bold text-slate-200 text-sm">
                          {offer.offeredQuantity.toLocaleString()} birds
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px]">Payment Terms:</span>
                        <div className="font-semibold text-cyan-300">{offer.offeredPaymentTerm}</div>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px]">Pickup Date:</span>
                        <div className="font-semibold text-slate-300">{offer.offeredPickupDate}</div>
                      </div>
                    </div>

                    {offer.notes && (
                      <p className="text-xs text-slate-400 italic bg-slate-950/40 p-2 rounded-lg border border-slate-800/50">
                        "{offer.notes}"
                      </p>
                    )}

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => rejectOffer(offer.id)}
                        className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 font-semibold text-xs flex items-center justify-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Decline</span>
                      </button>

                      <button
                        onClick={() => acceptOffer(offer.id)}
                        className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1 shadow"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Accept & Issue SVX ID</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Active Trades & History Table/Cards */}
      {(activeTab === 'active' || activeTab === 'history') && (
        <div className="space-y-4">
          {activeOrders.length === 0 && activeTab === 'active' ? (
            <div className="p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800">
              <FileText className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-300">No active trades in progress</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                Accept a buyer offer or make an offer on the Chicken or Egg marketplace to start a live trade pipeline.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(activeTab === 'active' ? activeOrders : completedOrders).map((tx) => {
                const isSeller = tx.sellerId === currentUser.id;
                const counterpartyName = isSeller ? tx.buyerName : tx.sellerName;
                const counterpartyRole = isSeller ? 'Buyer' : 'Seller';

                return (
                  <div
                    key={tx.id}
                    className="bg-slate-900 rounded-2xl border border-slate-800/90 hover:border-amber-500/50 p-4 sm:p-5 space-y-4 shadow-md transition-all group"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/70 px-2 py-0.5 rounded border border-amber-700/50">
                            {tx.id}
                          </span>
                          <span className="text-xs font-semibold text-slate-300">
                            {tx.breedOrType}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-100 mt-1">
                          {counterpartyRole}: {counterpartyName}
                        </h3>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {tx.sellerLocation.district} ➔ {tx.buyerLocation.district}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded-lg border border-emerald-800/60">
                          <Clock className="w-3 h-3" />
                          {tx.currentStage.replace(/_/g, ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <div>
                        <div className="text-slate-500 text-[10px]">Agreed Rate</div>
                        <div className="font-bold text-amber-400 mt-0.5">
                          ₹{tx.agreedPrice.toFixed(2)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 text-[10px]">Quantity</div>
                        <div className="font-bold text-slate-200 mt-0.5">
                          {tx.quantity.toLocaleString()} {tx.quantityUnit}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 text-[10px]">Payment</div>
                        <div className="font-bold text-emerald-400 mt-0.5 truncate">
                          {tx.paymentStatus}
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Trade Milestone Progress</span>
                        <span className="text-amber-400 font-semibold font-mono">
                          {tx.paymentStatus === 'COMPLETED' ? '100% Complete' : 'In Execution'}
                        </span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full transition-all duration-300"
                          style={{
                            width:
                              tx.currentStage === 'TRANSACTION_CLOSED'
                                ? '100%'
                                : tx.currentStage === 'PAYMENT_COMPLETED'
                                ? '90%'
                                : tx.currentStage === 'INVOICE_GENERATED'
                                ? '75%'
                                : tx.currentStage === 'WEIGHMENT_RECORDED'
                                ? '60%'
                                : tx.currentStage === 'IN_TRANSIT'
                                ? '40%'
                                : '20%',
                          }}
                        />
                      </div>
                    </div>

                    {/* Action Footers */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      {tx.invoiceNumber && (
                        <button
                          onClick={() => onOpenInvoice(tx)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
                          title="View Digital Invoice"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-400" />
                        </button>
                      )}

                      <button
                        onClick={() => onSelectTransaction(tx)}
                        className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow"
                      >
                        <span>Manage Trade Pipeline</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
