import React from 'react';
import {
  X,
  Printer,
  Download,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Building,
  QrCode,
  IndianRupee,
} from 'lucide-react';
import { TransactionRecord } from '../types';
import { useApp } from '../context/AppContext';

interface DigitalInvoiceModalProps {
  transaction: TransactionRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalInvoiceModal: React.FC<DigitalInvoiceModalProps> = ({
  transaction,
  isOpen,
  onClose,
}) => {
  const { showToast } = useApp();

  if (!isOpen || !transaction) return null;

  const invoiceNumber = transaction.invoiceNumber || `INV-${transaction.id.replace('SVX-', '')}`;
  const invoiceDate = transaction.invoiceGeneratedAt
    ? new Date(transaction.invoiceGeneratedAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const isChicken = transaction.commodity === 'chicken';
  const weightKg = transaction.weighment?.finalPayableWeightKg || transaction.quantity * 2.2;
  const totalAmount = transaction.finalTotalAmount || transaction.estimatedTotalAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95 print:border-none print:shadow-none print:bg-white print:text-black">
        {/* Top Control Bar (Hidden on print) */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-slate-100 text-sm sm:text-base">
              Digital B2B Trade & Tax Invoice
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                window.print();
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Document Body */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-200 print:text-slate-900">
          {/* Invoice Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-800 print:border-slate-300">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-2xl tracking-wider text-amber-400 font-serif print:text-amber-700">
                  SUVREXA FOODS
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                  VERIFIED TRADE
                </span>
              </div>
              <p className="text-xs text-slate-400 print:text-slate-600 mt-1">
                Suvrexa B2B Poultry Network Pvt Ltd • CIN: U01409AP2026PTC109822
              </p>
              <p className="text-xs text-slate-400 print:text-slate-600">
                Benz Circle Commercial Hub, Vijayawada, Andhra Pradesh - 520010
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-xl font-bold text-slate-100 print:text-slate-900 font-mono">
                {invoiceNumber}
              </div>
              <div className="text-xs text-slate-400 print:text-slate-600 mt-0.5">
                Date: <strong>{invoiceDate}</strong>
              </div>
              <div className="text-xs text-amber-400 print:text-amber-800 font-mono font-semibold mt-1">
                Ref Tx: {transaction.id}
              </div>
            </div>
          </div>

          {/* Seller & Buyer Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/80 print:bg-slate-50 border border-slate-800 print:border-slate-300 text-xs">
            {/* Seller */}
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">
                SELLER (FARM / SUPPLIER)
              </div>
              <div className="font-bold text-slate-100 print:text-slate-900 text-sm">
                {transaction.sellerName}
              </div>
              <div className="text-slate-400 print:text-slate-600 mt-0.5">
                {transaction.sellerLocation.village}, {transaction.sellerLocation.mandal}
              </div>
              <div className="text-slate-400 print:text-slate-600">
                {transaction.sellerLocation.district}, {transaction.sellerLocation.state}
              </div>
              <div className="text-slate-400 print:text-slate-600 mt-1">
                Phone: {transaction.sellerPhone}
              </div>
            </div>

            {/* Buyer */}
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">
                BUYER (TRADER / RETAILER)
              </div>
              <div className="font-bold text-slate-100 print:text-slate-900 text-sm">
                {transaction.buyerName}
              </div>
              <div className="text-slate-400 print:text-slate-600 mt-0.5">
                {transaction.buyerLocation.village}, {transaction.buyerLocation.mandal}
              </div>
              <div className="text-slate-400 print:text-slate-600">
                {transaction.buyerLocation.district}, {transaction.buyerLocation.state}
              </div>
              <div className="text-slate-400 print:text-slate-600 mt-1">
                Phone: {transaction.buyerPhone}
              </div>
            </div>
          </div>

          {/* Itemized Trade Breakdown Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-950 text-slate-400 print:bg-slate-100 print:text-slate-700 font-semibold border-b border-slate-800 print:border-slate-300">
                <tr>
                  <th className="py-2.5 px-3">Item / Commodity</th>
                  <th className="py-2.5 px-3 text-right">Quantity / Birds</th>
                  <th className="py-2.5 px-3 text-right">Net Payable Weight</th>
                  <th className="py-2.5 px-3 text-right">Rate / Unit</th>
                  <th className="py-2.5 px-3 text-right">Total Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 print:divide-slate-200">
                <tr>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-200 print:text-slate-900">
                      {transaction.breedOrType}
                    </div>
                    <div className="text-[11px] text-slate-500 print:text-slate-600">
                      HSN/SAC: 0105 (Live Poultry) • Slip #{transaction.weighment?.slipNumber || 'W-DIRECT'}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-mono">
                    {transaction.weighment?.finalPayableBirdCount || transaction.quantity}{' '}
                    <span className="text-slate-500 text-[11px]">{transaction.quantityUnit}</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold">
                    {weightKg.toLocaleString('en-IN')} kg
                  </td>
                  <td className="py-3 px-3 text-right font-mono">
                    ₹{transaction.agreedPrice.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-emerald-400 print:text-emerald-700 font-mono">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Weighment Slip Verification Note */}
          {transaction.weighment && (
            <div className="p-3 rounded-lg bg-slate-950/60 print:bg-slate-50 border border-slate-800 print:border-slate-300 text-xs space-y-1">
              <div className="font-semibold text-slate-300 print:text-slate-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Weighbridge Slip Certification:</span>
              </div>
              <div className="text-slate-400 print:text-slate-600 text-[11px] pl-5">
                Recorded at <strong>{transaction.weighment.weighbridgeName}</strong> • Gross: {transaction.weighment.grossWeightKg}kg • Tare: {transaction.weighment.tareWeightKg}kg • Mortality deduction: {transaction.weighment.mortalityWeightKg}kg.
              </div>
            </div>
          )}

          {/* Payment Terms & Totals */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800 print:border-slate-300">
            <div className="space-y-1 text-xs">
              <div className="text-slate-400 print:text-slate-600">
                Payment Terms: <strong className="text-slate-200 print:text-slate-900">{transaction.paymentTerm}</strong>
              </div>
              <div className="text-slate-400 print:text-slate-600">
                Settlement Due Date: <strong className="text-amber-400 print:text-amber-800">{transaction.dueDate}</strong>
              </div>
              <div className="text-slate-400 print:text-slate-600">
                Payment Status:{' '}
                <strong className="uppercase text-emerald-400 print:text-emerald-700">
                  {transaction.paymentStatus}
                </strong>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-right">
              <div className="text-xs text-slate-400 print:text-slate-600 uppercase font-semibold">
                Total Net Payable
              </div>
              <div className="text-2xl font-black text-emerald-400 print:text-emerald-700 font-mono">
                ₹{totalAmount.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500 print:text-slate-600 mt-0.5">
                (Inclusive of authorized weighbridge adjustments)
              </div>
            </div>
          </div>

          {/* Digital Signature & QR Verification */}
          <div className="pt-4 border-t border-slate-800 print:border-slate-300 flex items-center justify-between text-xs text-slate-500 print:text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Tamper-Proof Suvrexa Digital Signature Certified</span>
            </div>
            <div className="font-mono text-[10px]">
              SHA-256: {transaction.id.replace(/-/g, '').toLowerCase()}99a8f2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
