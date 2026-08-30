import React, { useState } from 'react';
import {
  ShieldCheck,
  Bell,
  Globe,
  UserCheck,
  TrendingUp,
  Truck,
  Layers,
  ShoppingBag,
  FileText,
  CreditCard,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  AlertTriangle,
  Menu,
  X,
  Store,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';
import { UserRole } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenRoleSwitcher: () => void;
  onOpenNotifications: () => void;
  onOpenAIAdvisor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenRoleSwitcher,
  onOpenNotifications,
  onOpenAIAdvisor,
}) => {
  const { currentUser, currentRole, language, setLanguage, notifications, fraudAlerts, disputes } = useApp();
  const t = useT(language);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;
  const activeDisputesCount = disputes.filter((d) => d.status !== 'RESOLVED' && d.status !== 'CLOSED').length;
  const highRiskAlerts = fraudAlerts.filter((f) => f.riskLevel === 'high' && f.status === 'NEW').length;

  const roleColors: Record<UserRole, { bg: string; text: string; border: string; label: string }> = {
    farmer: { bg: 'bg-emerald-950/80', text: 'text-emerald-400', border: 'border-emerald-700/60', label: 'Farmer / రైతు' },
    trader: { bg: 'bg-amber-950/80', text: 'text-amber-400', border: 'border-amber-700/60', label: 'Trader / వ్యాపారి' },
    retailer: { bg: 'bg-cyan-950/80', text: 'text-cyan-400', border: 'border-cyan-700/60', label: 'Retailer / షాప్' },
    egg_trader: { bg: 'bg-orange-950/80', text: 'text-orange-400', border: 'border-orange-700/60', label: 'Egg Trader / గుడ్ల వ్యాపారి' },
    admin: { bg: 'bg-purple-950/80', text: 'text-purple-400', border: 'border-purple-700/60', label: 'Admin / అడ్మిన్' },
  };

  const navItems = [
    { id: 'market', label: t.marketLive, icon: TrendingUp },
    { id: 'chicken', label: t.chickenMarket, icon: Layers },
    { id: 'eggs', label: t.eggMarket, icon: Store },
    { id: 'demand', label: t.demandMarket, icon: ShoppingBag },
    { id: 'trades', label: t.transactions, icon: FileText },
    { id: 'credit', label: t.creditLedger, icon: CreditCard },
    ...(currentRole === 'admin' ? [{ id: 'admin', label: t.adminPanel, icon: SlidersHorizontal }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 shadow-md">
      {/* Top Banner Ticker */}
      <div className="bg-gradient-to-r from-amber-950/70 via-slate-900 to-emerald-950/70 border-b border-slate-800/80 px-3 py-1 text-xs flex items-center justify-between text-slate-300">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar whitespace-nowrap">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            LIVE MARKET AP:
          </span>
          <span className="text-slate-300">
            Guntur Broiler: <strong className="text-emerald-400">₹124.50/kg (↑ 3.2%)</strong>
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">
            Vijayawada: <strong className="text-emerald-400">₹123.00/kg (↑ 2.8%)</strong>
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">
            NECC White Eggs: <strong className="text-amber-400">₹512 / 100 pcs</strong>
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">Verified 24h Volume: <strong>2,480 Tons</strong></span>
        </div>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenAIAdvisor}
            className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 text-xs font-medium px-2 py-0.5 rounded bg-amber-900/30 border border-amber-700/50 hover:bg-amber-900/50 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>AI Price Advisor</span>
          </button>

          <button
            onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors text-xs font-medium"
            title="Switch Language / భాష మార్చండి"
          >
            <Globe className="w-3 h-3 text-cyan-400" />
            <span>{language === 'en' ? 'తెలుగు (TE)' : 'English (EN)'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('market')}
              className="flex items-center gap-2.5 text-left focus:outline-none group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-emerald-600 p-0.5 shadow-lg shadow-amber-950/40 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-lg tracking-wider bg-gradient-to-br from-amber-400 to-emerald-400 bg-clip-text text-transparent">
                    SVX
                  </span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg text-slate-100 tracking-tight font-serif">
                    SUVREXA
                  </span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    FOODS
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 -mt-0.5 tracking-wide">
                  {language === 'te' ? 'భారతదేశ పౌల్ట్రీ ట్రేడ్ నెట్‌వర్క్' : "India's Poultry Trade Network"}
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Status, Role Switcher & Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notifications */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-800 border border-slate-700/60 transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifs > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center shadow">
                  {unreadNotifs}
                </span>
              )}
            </button>

            {/* Role Switcher Pill */}
            <button
              onClick={onOpenRoleSwitcher}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-semibold shadow-sm transition-all hover:scale-[1.02] ${
                roleColors[currentRole].bg
              } ${roleColors[currentRole].text} ${roleColors[currentRole].border}`}
              title="Switch Active Persona"
            >
              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <div className="text-left hidden sm:block">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider leading-none">Role:</div>
                <div className="leading-tight">{roleColors[currentRole].label}</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            {/* Profile / Trade Score Badge */}
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-800">
              <div className="text-right">
                <div className="text-xs font-semibold text-slate-200 truncate max-w-[120px]">
                  {currentUser.name}
                </div>
                <div className="flex items-center gap-1 justify-end text-[10px]">
                  <span className="text-slate-400">Score:</span>
                  <span className="font-bold text-amber-400 bg-amber-950/60 px-1 rounded border border-amber-800/40">
                    {currentUser.tradeScore}/100
                  </span>
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                </div>
              </div>
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border border-amber-500/40 ring-1 ring-slate-800"
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-800 border border-slate-700/60"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/50 mb-3">
            <div className="flex items-center gap-2">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover border border-amber-500/40"
              />
              <div>
                <div className="text-sm font-semibold text-slate-100">{currentUser.name}</div>
                <div className="text-xs text-amber-400 font-medium">
                  {currentUser.businessName} • {currentUser.location.district}
                </div>
              </div>
            </div>
            <button
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className="px-2 py-1 rounded bg-slate-700 text-xs font-semibold text-cyan-300"
            >
              {language === 'en' ? 'తెలుగు' : 'English'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-colors ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                      : 'text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                onOpenRoleSwitcher();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.switchRole}</span>
            </button>

            <button
              onClick={() => {
                onOpenAIAdvisor();
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold text-xs flex items-center justify-center gap-1 border border-amber-700/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Advisor</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
