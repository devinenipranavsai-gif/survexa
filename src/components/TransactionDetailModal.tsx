import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Truck,
  Scale,
  FileText,
  CreditCard,
  AlertTriangle,
  Star,
  ShieldCheck,
  MapPin,
  Phone,
  Calendar,
  Layers,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { TransactionRecord, TransactionStage } from '../types';

interface TransactionDetailModalProps {
  transaction: TransactionRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenWeighment: (tx: TransactionRecord) => void;
  onOpenInvoice: (tx: TransactionRecord) => void;
  onOpenDispute: (tx: TransactionRecord) => void;
  onOpenRating: (tx: TransactionRecord) => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  transaction,
  isOpen,
  onClose,
  onOpenWeighment,
  onOpenInvoice,
  onOpenDispute,
  onOpenRating,
}) => {
  const { updateTransactionStage, updateLogistics, markPaymentCompleted, language } = useApp();
  const t = useT(language);

  const [driverName, setDriverName] = useState('K. Venkat Rao');
  const [driverPhone, setDriverPhone] = useState('+91 94401 22910');
  const [vehicleNumber, setVehicleNumber] = useState('AP 16 TE 4421');
  const [vehicleType, setVehicleType] = useState('14ft Canter Crated');
  const [paymentRef, setPaymentRef] = useState(`UPI-${Math.floor(1000000000 + Math.random() * 9000000000)}`);
  const [showLogisticsEdit, setShowLogisticsEdit] = useState(false);

  if (!isOpen || !transaction) return null;

  const STAGES_ORDER: { stage: TransactionStage; label: string; desc: string }[] = [
    { stage: 'OFFER_ACCEPTED', label: 'Offer Accepted', desc: 'Trade terms locked' },
    { stage: 'ORDER_CONFIRMED', label: 'Order Confirmed', desc: 'SVX Trade ID allocated' },
    { stage: 'PICKUP_SCHEDULED', label: 'Pickup Scheduled', desc: 'Vehicle & Driver assigned' },
    { stage: 'LOADING_STARTED', label: 'Loading at Farm', desc: 'Crates loaded' },
    { stage: 'IN_TRANSIT', label: 'In Transit', desc: 'GPS route live' },
    { stage: 'ARRIVED_AT_DESTINATION', label: 'Arrived', desc: 'Vehicle at destination' },
    { stage: 'WEIGHMENT_RECORDED', label: 'Weighbridge Recorded', desc: 'Gross & Tare logged' },
    { stage: 'DELIVERY_ACCEPTED', label: 'Delivery Accepted', desc: 'Quality verified' },
    { stage: 'INVOICE_GENERATED', label: 'Invoice Generated', desc: 'Digital tax invoice ready' },
    { stage: 'PAYMENT_PENDING', label: 'Payment Pending', desc: 'Awaiting bank clearance' },
    { stage: 'PAYMENT_COMPLETED', label: 'Payment Settled', desc: 'Funds confirmed' },
    { stage: 'TRANSACTION_CLOSED', label: 'Trade Closed', desc: 'Audit archived' },
  ];

  const currentStageIndex = STAGES_ORDER.findIndex((s) => s.stage === transaction.currentStage);

  const handleSaveLogistics = (e: React.FormEvent) => {
    e.preventDefault();
    updateLogistics(transaction.id, {
      driverName,
      driverPhone,
      vehicleNumber,
      vehicleType,
      scheduledPickupTime: 'Today, 06:30 AM',
      estimatedArrivalTime: 'Today, 11:30 AM',
    });
    setShowLogisticsEdit(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/40 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-100 text-base sm:text-lg">
                  {transaction.breedOrType} Trade Order
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                  {transaction.id}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Seller: <strong className="text-slate-200">{transaction.sellerName}</strong> • Buyer:{' '}
                <strong className="text-slate-200">{transaction.buyerName}</strong>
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
        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Agreed Rate</div>
              <div className="text-base font-bold text-amber-400 mt-0.5">
                ₹{transaction.agreedPrice.toFixed(2)} /kg
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Ordered Qty</div>
              <div className="text-base font-bold text-slate-100 mt-0.5">
                {transaction.quantity.toLocaleString('en-IN')} {transaction.quantityUnit}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Payment Terms</div>
              <div className="text-base font-bold text-cyan-400 mt-0.5 truncate">
                {transaction.paymentTerm}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Valuation</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">
                ₹{Math.round(transaction.finalTotalAmount || transaction.estimatedTotalAmount).toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* 12-Stage Visual Progress Timeline */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Trade Lifecycle Pipeline (12-Stage State Machine)</span>
              </h4>
              <span className="text-[11px] font-mono font-bold text-amber-400">
                Stage {currentStageIndex + 1} of 12
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {STAGES_ORDER.map((item, idx) => {
                const isPassed = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                return (
                  <div
                    key={item.stage}
                    className={`p-2 rounded-lg text-center transition-all ${
                      isCurrent
                        ? 'bg-amber-500/20 border border-amber-500/60 shadow-sm'
                        : isPassed
                        ? 'bg-emerald-950/40 border border-emerald-800/40 text-slate-400'
                        : 'bg-slate-900/40 border border-slate-800/40 text-slate-600'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-bold ${
                        isCurrent
                          ? 'text-amber-300'
                          : isPassed
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {idx + 1}. {item.label}
                    </div>
                    <div className="text-[9px] text-slate-500 mt-0.5 truncate">{item.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive State Transition Controller */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 uppercase">
                Active Trade Actions & Workflows
              </span>
              <span className="text-xs text-amber-400 font-medium">
                Current: {transaction.currentStage.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {/* Step: Schedule Logistics */}
              {transaction.currentStage === 'ORDER_CONFIRMED' && (
                <button
                  onClick={() => setShowLogisticsEdit(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Truck className="w-4 h-4" />
                  <span>Assign Vehicle & Driver</span>
                </button>
              )}

              {/* Step: Start Loading */}
              {transaction.currentStage === 'PICKUP_SCHEDULED' && (
                <button
                  onClick={() => updateTransactionStage(transaction.id, 'LOADING_STARTED')}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Clock className="w-4 h-4" />
                  <span>Start Loading at Farm</span>
                </button>
              )}

              {/* Step: Dispatch */}
              {transaction.currentStage === 'LOADING_STARTED' && (
                <button
                  onClick={() => updateTransactionStage(transaction.id, 'IN_TRANSIT')}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Truck className="w-4 h-4" />
                  <span>Dispatch Vehicle (Mark In Transit)</span>
                </button>
              )}

              {/* Step: Arrived */}
              {transaction.currentStage === 'IN_TRANSIT' && (
                <button
                  onClick={() => updateTransactionStage(transaction.id, 'ARRIVED_AT_DESTINATION')}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Mark Arrived at Destination</span>
                </button>
              )}

              {/* Step: Weighbridge Slip */}
              {(transaction.currentStage === 'ARRIVED_AT_DESTINATION' ||
                transaction.currentStage === 'WEIGHMENT_RECORDED') && (
                <button
                  onClick={() => onOpenWeighment(transaction)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Scale className="w-4 h-4" />
                  <span>
                    {transaction.weighment ? 'Review Weighment Slip' : 'Enter Digital Weighment Slip'}
                  </span>
                </button>
              )}

              {/* Step: Accept Delivery */}
              {transaction.currentStage === 'WEIGHMENT_RECORDED' && (
                <button
                  onClick={() => updateTransactionStage(transaction.id, 'INVOICE_GENERATED')}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Accept Delivery & Generate Invoice</span>
                </button>
              )}

              {/* View Tax Invoice Button */}
              {transaction.invoiceNumber && (
                <button
                  onClick={() => onOpenInvoice(transaction)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center gap-1.5 border border-amber-700/50"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Tax Invoice ({transaction.invoiceNumber})</span>
                </button>
              )}

              {/* Step: Payment Settle */}
              {(transaction.currentStage === 'INVOICE_GENERATED' ||
                transaction.currentStage === 'PAYMENT_PENDING') &&
                transaction.paymentStatus !== 'COMPLETED' && (
                  <button
                    onClick={() => markPaymentCompleted(transaction.id, paymentRef)}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Record UPI / Bank Payment Settlement</span>
                  </button>
                )}

              {/* Rate counterparty */}
              {transaction.currentStage === 'PAYMENT_COMPLETED' && (
                <button
                  onClick={() => onOpenRating(transaction)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Star className="w-4 h-4" />
                  <span>Rate Trade Counterparty</span>
                </button>
              )}

              {/* Dispute Button */}
              <button
                onClick={() => onOpenDispute(transaction)}
                className="px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 text-rose-400 font-semibold text-xs flex items-center gap-1 border border-rose-800/40 ml-auto"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Raise Dispute</span>
              </button>
            </div>
          </div>

          {/* Logistics & Vehicle Information */}
          {transaction.logistics && (
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                  <Truck className="w-4 h-4 text-amber-400" />
                  <span>Logistics & Vehicle Telemetry</span>
                </div>
                <button
                  onClick={() => setShowLogisticsEdit(!showLogisticsEdit)}
                  className="text-xs text-amber-400 hover:underline"
                >
                  {showLogisticsEdit ? 'Cancel' : 'Edit Logistics'}
                </button>
              </div>

              {!showLogisticsEdit ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <div className="text-slate-500 text-[10px]">Driver Name</div>
                    <div className="font-semibold text-slate-200 mt-0.5">
                      {transaction.logistics.driverName}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Driver Phone</div>
                    <div className="font-semibold text-slate-200 mt-0.5">
                      {transaction.logistics.driverPhone}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Vehicle Reg Number</div>
                    <div className="font-semibold text-amber-300 font-mono mt-0.5">
                      {transaction.logistics.vehicleNumber}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px]">Vehicle Spec</div>
                    <div className="font-semibold text-slate-200 mt-0.5">
                      {transaction.logistics.vehicleType}
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveLogistics} className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div>
                    <label className="block text-slate-400 mb-1">Driver Name</label>
                    <input
                      type="text"
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Driver Phone</label>
                    <input
                      type="text"
                      value={driverPhone}
                      onChange={(e) => setDriverPhone(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Vehicle Number</label>
                    <input
                      type="text"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Vehicle Type</label>
                    <input
                      type="text"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200"
                    />
                  </div>
                  <div className="col-span-2 flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowLogisticsEdit(false)}
                      className="px-3 py-1 bg-slate-800 text-slate-300 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 bg-amber-500 text-slate-950 font-bold rounded-lg"
                    >
                      Save Logistics
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Weighment Slip Summary Card (If attached) */}
          {transaction.weighment && (
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Scale className="w-4 h-4" />
                  <span>Verified Weighbridge Slip #{transaction.weighment.slipNumber}</span>
                </div>
                <button
                  onClick={() => onOpenWeighment(transaction)}
                  className="text-xs text-emerald-400 underline font-semibold"
                >
                  View Details
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px]">Gross Weight:</span>
                  <div className="font-bold text-slate-200">
                    {transaction.weighment.grossWeightKg.toLocaleString()} kg
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Tare Weight:</span>
                  <div className="font-bold text-slate-200">
                    {transaction.weighment.tareWeightKg.toLocaleString()} kg
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Net Payable:</span>
                  <div className="font-bold text-emerald-400">
                    {transaction.weighment.finalPayableWeightKg.toLocaleString()} kg
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Mortality:</span>
                  <div className="font-bold text-rose-400">
                    {transaction.weighment.mortalityBirdCount} birds ({transaction.weighment.mortalityWeightKg} kg)
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
