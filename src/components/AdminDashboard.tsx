import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  Layers,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Edit3,
  Search,
  Scale,
  DollarSign,
  Activity,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';

export const AdminDashboard: React.FC = () => {
  const {
    auditLogs,
    fraudAlerts,
    marketRates,
    updateMarketBenchmarkRate,
    verifyUserKyc,
    language,
    showToast,
  } = useApp();
  const t = useT(language);

  const [activeAdminTab, setActiveAdminTab] = useState<'audit' | 'rates' | 'kyc' | 'fraud'>('rates');
  const [selectedRateDistrict, setSelectedRateDistrict] = useState(marketRates[0]?.district || 'Guntur');
  const [newBenchmarkPrice, setNewBenchmarkPrice] = useState<number>(123.5);
  const [rateReason, setRateReason] = useState('Morning NECC bulletin update for Guntur & Krishna zone');

  // KYC Mock queue for demonstration
  const [kycQueue, setKycQueue] = useState([
    {
      id: 'USR-AP-KYC-101',
      name: 'Rambabu Poultry Farms',
      owner: 'M. Rambabu',
      role: 'farmer',
      district: 'Guntur',
      docType: 'Farm Electricity Connection & Aadhaar',
      capacity: '40,000 birds / cycle',
      submittedAt: 'Today, 06:15 AM',
    },
    {
      id: 'USR-AP-KYC-102',
      name: 'Sree Balaji Broiler Traders',
      owner: 'V. Balaji Rao',
      role: 'trader',
      district: 'Vijayawada',
      docType: 'GST Registration & Bank Statement',
      capacity: '30 Tons daily transport',
      submittedAt: 'Today, 07:45 AM',
    },
  ]);

  const handleUpdateRate = (e: React.FormEvent) => {
    e.preventDefault();
    updateMarketBenchmarkRate(selectedRateDistrict, 'chicken', Number(newBenchmarkPrice), rateReason);
    showToast(`Benchmark rate updated for ${selectedRateDistrict} to ₹${newBenchmarkPrice}/kg`);
  };

  const handleApproveKyc = (id: string, name: string) => {
    verifyUserKyc(id, true);
    setKycQueue(kycQueue.filter((k) => k.id !== id));
    showToast(`KYC Approved & Badge granted to ${name}`);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
              <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif">
                {t.adminPanel} & Platform Control Center
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Command console for Market Index governance, KYC certification, Fraud detection, and Tamper-proof audit logging.
            </p>
          </div>

          {/* Admin Navigation Pills */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveAdminTab('rates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeAdminTab === 'rates'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Market Rate Governance
            </button>

            <button
              onClick={() => setActiveAdminTab('kyc')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
                activeAdminTab === 'kyc'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>KYC Verification</span>
              {kycQueue.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 bg-amber-500 text-slate-950 rounded-full text-[10px]">
                  {kycQueue.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveAdminTab('fraud')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeAdminTab === 'fraud'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Fraud & Risk Monitor
            </button>

            <button
              onClick={() => setActiveAdminTab('audit')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeAdminTab === 'audit'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              System Audit Trail
            </button>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="text-xs text-slate-400 font-semibold uppercase">Platform 24h GMV</div>
          <div className="text-xl sm:text-2xl font-black text-amber-400 mt-1">₹3.08 Crore</div>
          <div className="text-[11px] text-emerald-400 mt-0.5 font-medium">+14.2% week-on-week</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="text-xs text-slate-400 font-semibold uppercase">Settled Live Volume</div>
          <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-1">2,480 Tons</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Across 18 AP districts</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="text-xs text-slate-400 font-semibold uppercase">Verified Farmers & Traders</div>
          <div className="text-xl sm:text-2xl font-black text-cyan-400 mt-1">1,420 Active</div>
          <div className="text-[11px] text-slate-400 mt-0.5">99.4% KYC compliance</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="text-xs text-slate-400 font-semibold uppercase">Audit Integrity</div>
          <div className="text-xl sm:text-2xl font-black text-purple-400 mt-1">100% Immutable</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Zero retroactive mutations</div>
        </div>
      </div>

      {/* Tab 1: Market Rate Governance */}
      {activeAdminTab === 'rates' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-md">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-purple-400" />
                <span>Adjust Official NECC / District Reference Benchmark</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Updating the official benchmark publishes new rates instantly without altering past locked trade agreements.
              </p>
            </div>

            <form onSubmit={handleUpdateRate} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1 text-xs">
                    Target District
                  </label>
                  <select
                    value={selectedRateDistrict}
                    onChange={(e) => setSelectedRateDistrict(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-purple-500"
                  >
                    {marketRates.map((r) => (
                      <option key={r.id} value={r.district}>
                        {r.district} ({r.commodity})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1 text-xs">
                    New Reference Rate (₹ / kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newBenchmarkPrice}
                    onChange={(e) => setNewBenchmarkPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 font-bold focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1 text-xs">
                  Administrative Reason / Official Source Citation
                </label>
                <input
                  type="text"
                  required
                  value={rateReason}
                  onChange={(e) => setRateReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-purple-500 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-950/40"
                >
                  Publish & Broadcast Rate Change
                </button>
              </div>
            </form>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3 shadow-md">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Governance Rules
            </h3>
            <ul className="text-xs text-slate-400 space-y-2">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Every change is signed with Admin ID and audited permanently.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Existing signed buyer-seller contracts remain inviolate.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Suvrexa Market Index updates dynamically from executed weighbridges.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 2: KYC Queue */}
      {activeAdminTab === 'kyc' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-md">
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Pending KYC Verification Requests ({kycQueue.length})
              </h3>
              <p className="text-xs text-slate-400">
                Verify farm physical credentials, electricity meter bills, and trade licenses
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-800">
            {kycQueue.map((item) => (
              <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-amber-400">{item.id}</span>
                    <span className="text-xs uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {item.role}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-100 mt-1">{item.name}</h4>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Owner: <strong>{item.owner}</strong> • District: <strong>{item.district}</strong>
                  </div>
                  <div className="text-xs text-cyan-400 mt-1">
                    Document: {item.docType} • Capacity: {item.capacity}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setKycQueue(kycQueue.filter((k) => k.id !== item.id))}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    Request Info
                  </button>
                  <button
                    onClick={() => handleApproveKyc(item.id, item.name)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Approve & Grant Badge</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Fraud Alerts */}
      {activeAdminTab === 'fraud' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fraudAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-3 shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`p-1.5 rounded-lg ${
                        alert.riskLevel === 'high'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{alert.alertType}</h4>
                      <div className="text-xs text-slate-400 font-mono">{alert.id}</div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      alert.riskLevel === 'high' ? 'bg-rose-950 text-rose-400' : 'bg-amber-950 text-amber-400'
                    }`}
                  >
                    {alert.riskLevel} Risk
                  </span>
                </div>

                <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  {alert.description}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>Detected at: {alert.detectedAt}</span>
                  <button className="text-purple-400 hover:underline font-semibold">
                    Investigate Account ➔
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Tamper-Proof Audit Trail */}
      {activeAdminTab === 'audit' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-md">
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" />
                <span>Immutable System Audit Logs</span>
              </h3>
              <p className="text-xs text-slate-400">
                Cryptographically hashed record of every administrative and financial action
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">Append-only log</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Log ID & Timestamp</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 px-4">Target Resource</th>
                  <th className="py-3 px-4">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-200">{log.id}</div>
                      <div className="text-[10px] text-slate-500 font-sans">{log.timestamp}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-semibold">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-sans text-slate-300 font-medium">
                      {log.actorName} ({log.actorRole})
                    </td>
                    <td className="py-3 px-4 text-cyan-400">{log.targetResource}</td>
                    <td className="py-3 px-4 text-slate-500">{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
