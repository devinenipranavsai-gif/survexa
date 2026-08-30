import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { MarketDiscoveryView } from './components/MarketDiscoveryView';
import { ChickenMarketplace } from './components/ChickenMarketplace';
import { EggMarketplace } from './components/EggMarketplace';
import { DemandMarketplace } from './components/DemandMarketplace';
import { TransactionsView } from './components/TransactionsView';
import { CreditLedgerView } from './components/CreditLedgerView';
import { AdminDashboard } from './components/AdminDashboard';

// Modals
import { OfferModal } from './components/OfferModal';
import { TransactionDetailModal } from './components/TransactionDetailModal';
import { DigitalWeighmentModal } from './components/DigitalWeighmentModal';
import { DigitalInvoiceModal } from './components/DigitalInvoiceModal';
import { DisputeModal } from './components/DisputeModal';
import { RatingModal } from './components/RatingModal';
import { AddChickenListingModal } from './components/AddChickenListingModal';
import { AddEggListingModal } from './components/AddEggListingModal';
import { CreateDemandModal } from './components/CreateDemandModal';
import { RoleSwitcherModal } from './components/RoleSwitcherModal';
import { AIPriceAdvisorModal } from './components/AIPriceAdvisorModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { ChickenListing, EggListing, DemandListing, TransactionRecord } from './types';

function MainLayout() {
  const { currentRole, transactions } = useApp();
  const [activeTab, setActiveTab] = useState<string>('market');

  // Modal States
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAIAdvisorOpen, setIsAIAdvisorOpen] = useState(false);

  // Listing Modals
  const [isAddChickenOpen, setIsAddChickenOpen] = useState(false);
  const [isAddEggOpen, setIsAddEggOpen] = useState(false);
  const [isCreateDemandOpen, setIsCreateDemandOpen] = useState(false);

  // Offer Modal
  const [selectedListingForOffer, setSelectedListingForOffer] = useState<{
    listing: ChickenListing | EggListing | DemandListing;
    type: 'chicken' | 'egg' | 'demand';
  } | null>(null);

  // Transaction modals
  const [selectedTransaction, setSelectedTransaction] = useState<TransactionRecord | null>(null);
  const [isTxDetailOpen, setIsTxDetailOpen] = useState(false);
  const [isWeighmentOpen, setIsWeighmentOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [isDisputeOpen, setIsDisputeOpen] = useState(false);
  const [isRatingOpen, setIsRatingOpen] = useState(false);

  // Filter cross-reference from Market table to Chicken Marketplace
  const [districtFilter, setDistrictFilter] = useState<string | undefined>(undefined);

  const handleOpenTransaction = (tx: TransactionRecord) => {
    setSelectedTransaction(tx);
    setIsTxDetailOpen(true);
  };

  const handleOpenWeighment = (tx: TransactionRecord) => {
    setSelectedTransaction(tx);
    setIsWeighmentOpen(true);
  };

  const handleOpenInvoice = (tx: TransactionRecord) => {
    setSelectedTransaction(tx);
    setIsInvoiceOpen(true);
  };

  const handleOpenDispute = (tx: TransactionRecord) => {
    setSelectedTransaction(tx);
    setIsDisputeOpen(true);
  };

  const handleOpenRating = (tx: TransactionRecord) => {
    setSelectedTransaction(tx);
    setIsRatingOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Main Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'market' && (
          <MarketDiscoveryView
            onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
            onSelectDistrictToFilter={(district) => {
              setDistrictFilter(district);
              setActiveTab('chicken');
            }}
          />
        )}

        {activeTab === 'chicken' && (
          <ChickenMarketplace
            onOpenAddListing={() => setIsAddChickenOpen(true)}
            onSelectListingForOffer={(listing) =>
              setSelectedListingForOffer({ listing, type: 'chicken' })
            }
            initialDistrictFilter={districtFilter}
          />
        )}

        {activeTab === 'eggs' && (
          <EggMarketplace
            onOpenAddEggListing={() => setIsAddEggOpen(true)}
            onSelectEggListingForOffer={(listing) =>
              setSelectedListingForOffer({ listing, type: 'egg' })
            }
          />
        )}

        {activeTab === 'demand' && (
          <DemandMarketplace
            onOpenCreateDemand={() => setIsCreateDemandOpen(true)}
            onSelectDemandForQuote={(demand) =>
              setSelectedListingForOffer({ listing: demand, type: 'demand' })
            }
          />
        )}

        {activeTab === 'trades' && (
          <TransactionsView
            onSelectTransaction={handleOpenTransaction}
            onOpenWeighment={handleOpenWeighment}
            onOpenInvoice={handleOpenInvoice}
          />
        )}

        {activeTab === 'credit' && <CreditLedgerView />}

        {activeTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 px-4 text-center text-xs text-slate-500 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300 font-serif">SUVREXA FOODS</span>
            <span>• India's Poultry Trade Network</span>
          </div>
          <div>
            Built with Real-Time Weighbridge Telemetry, NECC Market Indices & Tamper-Proof Audit Logging.
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <OfferModal
        isOpen={!!selectedListingForOffer}
        onClose={() => setSelectedListingForOffer(null)}
        listing={selectedListingForOffer?.listing || null}
        listingType={selectedListingForOffer?.type || 'chicken'}
      />

      <TransactionDetailModal
        isOpen={isTxDetailOpen}
        onClose={() => setIsTxDetailOpen(false)}
        transaction={selectedTransaction}
        onOpenWeighment={(tx) => {
          setIsTxDetailOpen(false);
          handleOpenWeighment(tx);
        }}
        onOpenInvoice={(tx) => {
          setIsTxDetailOpen(false);
          handleOpenInvoice(tx);
        }}
        onOpenDispute={(tx) => {
          setIsTxDetailOpen(false);
          handleOpenDispute(tx);
        }}
        onOpenRating={(tx) => {
          setIsTxDetailOpen(false);
          handleOpenRating(tx);
        }}
      />

      <DigitalWeighmentModal
        isOpen={isWeighmentOpen}
        onClose={() => setIsWeighmentOpen(false)}
        transaction={selectedTransaction}
      />

      <DigitalInvoiceModal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        transaction={selectedTransaction}
      />

      <DisputeModal
        isOpen={isDisputeOpen}
        onClose={() => setIsDisputeOpen(false)}
        transaction={selectedTransaction}
      />

      <RatingModal
        isOpen={isRatingOpen}
        onClose={() => setIsRatingOpen(false)}
        transaction={selectedTransaction}
      />

      <AddChickenListingModal
        isOpen={isAddChickenOpen}
        onClose={() => setIsAddChickenOpen(false)}
      />

      <AddEggListingModal
        isOpen={isAddEggOpen}
        onClose={() => setIsAddEggOpen(false)}
      />

      <CreateDemandModal
        isOpen={isCreateDemandOpen}
        onClose={() => setIsCreateDemandOpen(false)}
      />

      <RoleSwitcherModal
        isOpen={isRoleSwitcherOpen}
        onClose={() => setIsRoleSwitcherOpen(false)}
      />

      <AIPriceAdvisorModal
        isOpen={isAIAdvisorOpen}
        onClose={() => setIsAIAdvisorOpen(false)}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onSelectTransactionId={(txId) => {
          const foundTx = transactions.find((t) => t.id === txId);
          if (foundTx) {
            handleOpenTransaction(foundTx);
          } else {
            setActiveTab('trades');
          }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
