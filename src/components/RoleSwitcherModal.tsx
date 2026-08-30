import React from 'react';
import {
  X,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
  Building,
  MapPin,
  Scale,
  CreditCard,
  Layers,
  Store,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { DEMO_USERS } from '../data/mockData';
import { UserRole } from '../types';

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentRole, switchUserRole, language, showToast } = useApp();
  const t = useT(language);

  if (!isOpen) return null;

  const roleIcons: Record<UserRole, any> = {
    farmer: Layers,
    trader: Scale,
    retailer: Store,
    egg_trader: Store,
    admin: SlidersHorizontal,
  };

  const handleSelectRole = (role: UserRole) => {
    switchUserRole(role);
    showToast(`Switched active view to ${role.toUpperCase()}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Switch Platform Persona / Role
              </h3>
              <p className="text-xs text-slate-400">
                Experience the poultry trading lifecycle from every participant perspective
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

        {/* Personas List */}
        <div className="p-5 space-y-3">
          {Object.entries(DEMO_USERS).map(([key, user]) => {
            const isSelected = currentRole === user.role;
            const Icon = roleIcons[user.role];

            return (
              <div
                key={user.id}
                onClick={() => handleSelectRole(user.role)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-100">{user.name}</span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                          user.role === 'farmer'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : user.role === 'trader'
                            ? 'bg-amber-950 text-amber-400 border border-amber-800'
                            : user.role === 'retailer'
                            ? 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                            : user.role === 'egg_trader'
                            ? 'bg-orange-950 text-orange-400 border border-orange-800'
                            : 'bg-purple-950 text-purple-400 border border-purple-800'
                        }`}
                      >
                        {user.role}
                      </span>
                    </div>

                    <div className="text-xs text-slate-300 font-medium mt-0.5">
                      {user.businessName}
                    </div>

                    <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      <span>
                        {user.location.village}, {user.location.mandal}, {user.location.district}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center sm:flex-col sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800/80">
                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-slate-400 text-[11px]">Trade Score:</span>
                    <strong className="text-amber-400 font-bold bg-amber-950/60 px-1.5 py-0.2 rounded border border-amber-800/40">
                      {user.tradeScore}/100
                    </strong>
                  </div>

                  <span
                    className={`text-xs font-semibold mt-1 px-2.5 py-1 rounded-lg ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {isSelected ? 'Active Profile' : 'Select'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
