import React from 'react';
import {
  CreditCard,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building,
  FileText,
  IndianRupee,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';

export const CreditLedgerView: React.FC = () => {
  const { creditLedgers, currentUser, transactions, language } = useApp();
  const t = useT(language);

  // Relevant credit ledger
  const ledger = creditLedgers.find((c) => c.userId === currentUser.id) || creditLedgers[0];
  const userTx = transactions.filter(
    (tx) => tx.buyerId === currentUser.id || tx.sellerId === currentUser.id
  );

  const utilizationPct = Math.round((ledger.utilizedCredit / ledger.creditLimit) * 100);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900/80 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
                {t.creditLedger} & Trade Credit
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-bold">
                Grade: {ledger.creditTier}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Automated B2B credit limits based on weighbridge settlement history, bank clearance consistency, and counterparty ratings.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Trade Score:</span>
            <div className="px-3 py-1.5 rounded-xl bg-amber-950/80 border border-amber-700/50 text-amber-400 font-black text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{ledger.tradeScore} / 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Approved Credit Limit */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase">
            <span>Approved Limit</span>
            <CreditCard className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-slate-100">
            ₹{ledger.creditLimit.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-500">
            Next review in 18 days based on turnover
          </div>
        </div>

        {/* Utilized Credit */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase">
            <span>Utilized Balance</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">
            ₹{ledger.utilizedCredit.toLocaleString('en-IN')}
          </div>
          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800 mt-2">
            <div
              className={`h-full ${utilizationPct > 80 ? 'bg-rose-500' : 'bg-amber-500'}`}
              style={{ width: `${utilizationPct}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between">
            <span>{utilizationPct}% Utilized</span>
            <span>₹{ledger.availableCredit.toLocaleString('en-IN')} Available</span>
          </div>
        </div>

        {/* Overdue / Risk Status */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase">
            <span>Overdue Amount</span>
            <AlertTriangle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">
            ₹{ledger.overdueAmount.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-500">
            0 overdue invoices • Excellent standing
          </div>
        </div>
      </div>

      {/* Aging Schedule Breakdown */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-md">
        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
          Credit Aging Schedule & Invoice Maturity
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <div className="text-[11px] text-slate-400">Current (0-3 Days)</div>
            <div className="text-lg font-bold text-emerald-400 mt-1">₹3,40,000</div>
            <div className="text-[10px] text-slate-500 mt-0.5">1 Active Invoice</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <div className="text-[11px] text-slate-400">4 - 7 Days</div>
            <div className="text-lg font-bold text-amber-400 mt-1">₹0.00</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Clear</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <div className="text-[11px] text-slate-400">8 - 15 Days</div>
            <div className="text-lg font-bold text-slate-400 mt-1">₹0.00</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Clear</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <div className="text-[11px] text-slate-400">&gt; 15 Days Overdue</div>
            <div className="text-lg font-bold text-slate-400 mt-1">₹0.00</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Zero Delinquency</div>
          </div>
        </div>
      </div>

      {/* Credit Transaction Ledger Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-md">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100">
            Settlement & Credit Clearance History
          </h3>
          <span className="text-xs text-slate-400">Real-time bank synchronization</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Tx ID / Ref</th>
                <th className="py-3 px-4">Counterparty</th>
                <th className="py-3 px-4 text-right">Invoice Amount</th>
                <th className="py-3 px-4">Terms</th>
                <th className="py-3 px-4">Maturity Date</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {userTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-mono font-bold text-amber-400">
                    {tx.id}
                  </td>
                  <td className="py-3.5 px-4 text-slate-200">
                    {currentUser.id === tx.buyerId ? tx.sellerName : tx.buyerName}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-100 font-bold">
                    ₹{Math.round(tx.finalTotalAmount || tx.estimatedTotalAmount).toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{tx.paymentTerm}</td>
                  <td className="py-3.5 px-4 text-slate-300 font-mono">{tx.dueDate}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded ${
                        tx.paymentStatus === 'COMPLETED'
                          ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50'
                          : 'bg-amber-950/70 text-amber-400 border border-amber-800/50'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {tx.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
