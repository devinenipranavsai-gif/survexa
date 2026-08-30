import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  UserRole,
  Language,
  ChickenListing,
  EggListing,
  DemandListing,
  TradeOffer,
  TransactionRecord,
  TransactionStage,
  PaymentStatus,
  MarketRateDistrict,
  PriceHistoryPoint,
  CreditLedgerEntry,
  DisputeRecord,
  FraudAlert,
  AuditLog,
  AppNotification,
  UserRating,
  DigitalWeighment,
  LogisticsDetails,
  CommodityType,
  PaymentTerm,
} from '../types';
import {
  DEMO_USERS,
  INITIAL_CHICKEN_LISTINGS,
  INITIAL_EGG_LISTINGS,
  INITIAL_DEMAND_LISTINGS,
  INITIAL_TRANSACTIONS,
  INITIAL_DISTRICT_MARKET_RATES,
  PRICE_TREND_30_DAYS,
  INITIAL_CREDIT_LEDGER,
  INITIAL_DISPUTES,
  INITIAL_FRAUD_ALERTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RATINGS,
} from '../data/mockData';

interface AppContextType {
  currentUser: UserProfile;
  currentRole: UserRole;
  language: Language;
  setLanguage: (lang: Language) => void;
  switchUserRole: (role: UserRole) => void;
  switchUserById: (userId: string) => void;
  allUsers: UserProfile[];

  // Marketplace Listings
  chickenListings: ChickenListing[];
  eggListings: EggListing[];
  demandListings: DemandListing[];
  addChickenListing: (listing: Omit<ChickenListing, 'id' | 'createdAt' | 'isActive' | 'verificationStatus' | 'lastVerifiedAt' | 'expiresAt'>) => void;
  addEggListing: (listing: Omit<EggListing, 'id' | 'createdAt' | 'isActive' | 'verificationStatus' | 'lastVerifiedAt' | 'expiresAt'>) => void;
  createDemandListing: (demand: Omit<DemandListing, 'id' | 'createdAt' | 'isActive' | 'buyerVerificationStatus' | 'expiresAt'>) => void;

  // Offers & Negotiation
  offers: TradeOffer[];
  sendOffer: (data: {
    listingId: string;
    listingType: CommodityType | 'demand';
    receiverId: string;
    receiverName: string;
    receiverRole: UserRole;
    offeredQuantity: number;
    offeredPrice: number;
    offeredPickupDate: string;
    offeredPaymentTerm: PaymentTerm;
    creditDays: number;
    notes?: string;
  }) => void;
  respondToOffer: (offerId: string, action: 'ACCEPT' | 'REJECT' | 'COUNTER', counterData?: { price: number; quantity: number; notes?: string }) => void;

  // Transactions & Trade Execution
  transactions: TransactionRecord[];
  activeTransactionModal: TransactionRecord | null;
  setActiveTransactionModal: (tx: TransactionRecord | null) => void;
  updateTransactionStage: (txId: string, newStage: TransactionStage, note?: string) => void;
  recordDigitalWeighment: (txId: string, weighmentData: Omit<DigitalWeighment, 'id' | 'transactionId' | 'recordedAt'>) => void;
  updateLogistics: (txId: string, logistics: LogisticsDetails) => void;
  recordPayment: (txId: string, status: PaymentStatus, note?: string) => void;

  // Disputes & Resolution
  disputes: DisputeRecord[];
  raiseDispute: (data: Omit<DisputeRecord, 'id' | 'status' | 'createdAt'>) => void;
  resolveDispute: (disputeId: string, decision: string, adjustedAmount?: number) => void;

  // Ratings
  ratings: UserRating[];
  submitRating: (ratingData: Omit<UserRating, 'id' | 'createdAt' | 'isVerifiedTransaction'>) => void;

  // Market & Pricing
  marketRates: MarketRateDistrict[];
  priceHistory: PriceHistoryPoint[];
  updateDistrictMarketRate: (districtId: string, newRefRate: number) => void;

  // Credit Ledger & Trade Score
  creditLedger: CreditLedgerEntry[];
  calculateTradeScore: (userId: string) => number;

  // Fraud & Audit
  fraudAlerts: FraudAlert[];
  auditLogs: AuditLog[];
  addAuditLog: (action: string, targetEntity: string, targetId: string, details: string) => void;
  resolveFraudAlert: (alertId: string, status: 'DISMISSED' | 'ACTION_TAKEN', notes?: string) => void;

  // Notifications
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;

  // AI Insights
  getAIPricePrediction: (district: string, breed: string, weightKg: number) => { min: number; max: number; recommendation: string; confidence: number };

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEMO_USERS[0]); // Default: Farmer
  const [currentRole, setCurrentRole] = useState<UserRole>('farmer');
  const [language, setLanguage] = useState<Language>('en');
  const [allUsers, setAllUsers] = useState<UserProfile[]>(DEMO_USERS);

  const [chickenListings, setChickenListings] = useState<ChickenListing[]>(INITIAL_CHICKEN_LISTINGS);
  const [eggListings, setEggListings] = useState<EggListing[]>(INITIAL_EGG_LISTINGS);
  const [demandListings, setDemandListings] = useState<DemandListing[]>(INITIAL_DEMAND_LISTINGS);
  const [offers, setOffers] = useState<TradeOffer[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [activeTransactionModal, setActiveTransactionModal] = useState<TransactionRecord | null>(null);
  const [disputes, setDisputes] = useState<DisputeRecord[]>(INITIAL_DISPUTES);
  const [ratings, setRatings] = useState<UserRating[]>(INITIAL_RATINGS);
  const [marketRates, setMarketRates] = useState<MarketRateDistrict[]>(INITIAL_DISTRICT_MARKET_RATES);
  const [priceHistory] = useState<PriceHistoryPoint[]>(PRICE_TREND_30_DAYS);
  const [creditLedger, setCreditLedger] = useState<CreditLedgerEntry[]>(INITIAL_CREDIT_LEDGER);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>(INITIAL_FRAUD_ALERTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const addAuditLog = (action: string, targetEntity: string, targetId: string, details: string) => {
    const newLog: AuditLog = {
      id: `AUD-${String(Date.now()).slice(-4)}`,
      action,
      performedBy: `${currentUser.name} (${currentUser.role})`,
      userRole: currentUser.role,
      targetEntity,
      targetId,
      details,
      ipAddress: '103.24.182.11',
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const switchUserRole = (role: UserRole) => {
    const matchingUser = allUsers.find((u) => u.role === role) || DEMO_USERS.find((u) => u.role === role);
    if (matchingUser) {
      setCurrentUser(matchingUser);
      setCurrentRole(role);
      showToast(`Switched to demo role: ${role.toUpperCase()} (${matchingUser.name})`);
      addAuditLog('ROLE_SWITCH', 'UserSession', matchingUser.id, `User switched active persona to ${role}`);
    }
  };

  const switchUserById = (userId: string) => {
    const user = allUsers.find((u) => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setCurrentRole(user.role);
      showToast(`Logged in as: ${user.name} (${user.role})`);
    }
  };

  // Add Chicken Listing
  const addChickenListing = (data: Omit<ChickenListing, 'id' | 'createdAt' | 'isActive' | 'verificationStatus' | 'lastVerifiedAt' | 'expiresAt'>) => {
    const now = new Date();
    const expiry = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24hr expiry

    const newListing: ChickenListing = {
      ...data,
      id: `LST-CHK-2026-${String(chickenListings.length + 1).padStart(3, '0')}`,
      verificationStatus: 'verified',
      lastVerifiedAt: 'Just Now (GPS Farm Tagged)',
      expiresAt: expiry.toISOString(),
      createdAt: now.toISOString(),
      isActive: true,
      aiSuggestedPriceRange: {
        min: data.askingPricePerKg - 2,
        max: data.askingPricePerKg + 3,
      },
    };

    setChickenListings((prev) => [newListing, ...prev]);
    showToast(`Chicken stock posted successfully! ID: ${newListing.id}`);
    addAuditLog('CREATE_CHICKEN_LISTING', 'ChickenListing', newListing.id, `Created listing for ${data.birdCount} ${data.breed} birds at ₹${data.askingPricePerKg}/kg`);
  };

  // Add Egg Listing
  const addEggListing = (data: Omit<EggListing, 'id' | 'createdAt' | 'isActive' | 'verificationStatus' | 'lastVerifiedAt' | 'expiresAt'>) => {
    const now = new Date();
    const expiry = new Date(now.getTime() + 48 * 60 * 60 * 1000); // 48hr expiry

    const newListing: EggListing = {
      ...data,
      id: `LST-EGG-2026-${String(eggListings.length + 1).padStart(3, '0')}`,
      verificationStatus: 'verified',
      lastVerifiedAt: 'Just Now (NECC Batch Verified)',
      expiresAt: expiry.toISOString(),
      createdAt: now.toISOString(),
      isActive: true,
    };

    setEggListings((prev) => [newListing, ...prev]);
    showToast(`Egg stock posted successfully! ID: ${newListing.id}`);
    addAuditLog('CREATE_EGG_LISTING', 'EggListing', newListing.id, `Created listing for ${data.trayCount} trays (${data.totalEggCount} eggs) at ₹${data.pricePerEgg}/egg`);
  };

  // Create Demand Listing
  const createDemandListing = (data: Omit<DemandListing, 'id' | 'createdAt' | 'isActive' | 'buyerVerificationStatus' | 'expiresAt'>) => {
    const now = new Date();
    const expiry = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const newDemand: DemandListing = {
      ...data,
      id: `DMD-2026-${String(demandListings.length + 1).padStart(3, '0')}`,
      buyerVerificationStatus: 'verified',
      createdAt: now.toISOString(),
      expiresAt: expiry.toISOString(),
      isActive: true,
      fulfilledQuantity: 0,
    };

    setDemandListings((prev) => [newDemand, ...prev]);
    showToast(`Buyer demand posted! ID: ${newDemand.id}`);
    addAuditLog('CREATE_DEMAND_LISTING', 'DemandListing', newDemand.id, `Buyer created demand for ${data.requiredQuantity} ${data.quantityUnit}`);
  };

  // Send Trade Offer
  const sendOffer = (data: {
    listingId: string;
    listingType: CommodityType | 'demand';
    receiverId: string;
    receiverName: string;
    receiverRole: UserRole;
    offeredQuantity: number;
    offeredPrice: number;
    offeredPickupDate: string;
    offeredPaymentTerm: PaymentTerm;
    creditDays: number;
    notes?: string;
  }) => {
    const now = new Date().toISOString();
    const newOffer: TradeOffer = {
      id: `OFR-${String(Date.now()).slice(-6)}`,
      listingId: data.listingId,
      listingType: data.listingType,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderTradeScore: currentUser.tradeScore,
      receiverId: data.receiverId,
      receiverName: data.receiverName,
      receiverRole: data.receiverRole,
      offeredQuantity: data.offeredQuantity,
      offeredPrice: data.offeredPrice,
      offeredPickupDate: data.offeredPickupDate,
      offeredPaymentTerm: data.offeredPaymentTerm,
      creditDays: data.creditDays,
      status: 'PENDING',
      history: [
        {
          actionBy: currentUser.name,
          actionType: 'ORIGINAL_OFFER',
          price: data.offeredPrice,
          quantity: data.offeredQuantity,
          timestamp: now,
          notes: data.notes,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    setOffers((prev) => [newOffer, ...prev]);

    // Send notification to receiver
    const newNotif: AppNotification = {
      id: `NTF-${Date.now()}`,
      userId: data.receiverId,
      title: 'New Trade Offer Received',
      titleTe: 'కొత్త ట్రేడ్ ఆఫర్ వచ్చింది',
      body: `${currentUser.name} offered ₹${data.offeredPrice} for ${data.offeredQuantity} units (${data.offeredPaymentTerm})`,
      bodyTe: `${currentUser.name} ₹${data.offeredPrice} ధరతో ${data.offeredQuantity} యూనిట్లకు ఆఫర్ పంపారు`,
      type: 'OFFER',
      isRead: false,
      createdAt: 'Just now',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    showToast(`Offer of ₹${data.offeredPrice} submitted to ${data.receiverName}!`);
    addAuditLog('SEND_OFFER', 'TradeOffer', newOffer.id, `Sent offer for ${data.offeredQuantity} units at ₹${data.offeredPrice}`);
  };

  // Respond to Offer
  const respondToOffer = (
    offerId: string,
    action: 'ACCEPT' | 'REJECT' | 'COUNTER',
    counterData?: { price: number; quantity: number; notes?: string }
  ) => {
    const now = new Date().toISOString();
    setOffers((prev) =>
      prev.map((o) => {
        if (o.id !== offerId) return o;

        if (action === 'ACCEPT') {
          // Trigger new transaction lifecycle!
          const txId = `SVX-2026-AP-${String(transactions.length + 845).padStart(6, '0')}`;
          const isChicken = o.listingType === 'chicken';
          const estimatedTotal = isChicken ? o.offeredQuantity * 2.2 * o.offeredPrice : o.offeredQuantity * o.offeredPrice;

          const isSenderSeller = o.senderRole === 'farmer' || o.senderRole === 'egg_trader';
          const sellerId = isSenderSeller ? o.senderId : o.receiverId;
          const sellerName = isSenderSeller ? o.senderName : o.receiverName;
          const buyerId = isSenderSeller ? o.receiverId : o.senderId;
          const buyerName = isSenderSeller ? o.receiverName : o.senderName;

          const newTx: TransactionRecord = {
            id: txId,
            commodity: isChicken ? 'chicken' : 'egg',
            breedOrType: isChicken ? 'Cobb 430 / Broiler' : 'White Commercial Grade A',
            sellerId,
            sellerName,
            sellerPhone: '+91 98480 12345',
            sellerLocation: {
              state: 'Andhra Pradesh',
              district: 'Guntur',
              mandal: 'Tenali',
              village: 'Burripalem Farm',
            },
            buyerId,
            buyerName,
            buyerPhone: '+91 99890 98765',
            buyerLocation: {
              state: 'Andhra Pradesh',
              district: 'Krishna (Vijayawada)',
              mandal: 'Gannavaram',
              village: 'Mustabad Hub',
            },
            quantity: o.offeredQuantity,
            quantityUnit: isChicken ? 'birds' : 'trays',
            agreedPrice: o.offeredPrice,
            estimatedTotalAmount: Math.round(estimatedTotal),
            stage: 'ORDER_CONFIRMED',
            paymentStatus: 'pending',
            paymentTerm: o.offeredPaymentTerm,
            creditDays: o.creditDays,
            dueDate: new Date(Date.now() + (o.creditDays || 1) * 86400000).toISOString().split('T')[0],
            createdAt: now,
            pickupScheduledDate: o.offeredPickupDate || now,
            isDisputed: false,
            hasBuyerRated: false,
            hasSellerRated: false,
            timeline: [
              {
                stage: 'OFFER_ACCEPTED',
                timestamp: now,
                note: `Offer accepted by ${currentUser.name} at ₹${o.offeredPrice}`,
                updatedBy: currentUser.id,
              },
              {
                stage: 'ORDER_CONFIRMED',
                timestamp: now,
                note: `Order locked. Generated Suvrexa Transaction ID: ${txId}`,
                updatedBy: 'SYSTEM',
              },
            ],
          };

          setTransactions((t) => [newTx, ...t]);
          showToast(`Offer accepted! Created Transaction ${txId}`);
          addAuditLog('ACCEPT_OFFER_CREATE_TRANSACTION', 'TransactionRecord', txId, `Accepted offer and locked transaction at ₹${o.offeredPrice}`);

          return {
            ...o,
            status: 'ACCEPTED',
            updatedAt: now,
            history: [
              ...o.history,
              {
                actionBy: currentUser.name,
                actionType: 'ACCEPT',
                price: o.offeredPrice,
                quantity: o.offeredQuantity,
                timestamp: now,
                notes: 'Offer Accepted and Transaction Created',
              },
            ],
          };
        } else if (action === 'REJECT') {
          showToast(`Offer rejected.`);
          return {
            ...o,
            status: 'REJECTED',
            updatedAt: now,
            history: [
              ...o.history,
              {
                actionBy: currentUser.name,
                actionType: 'REJECT',
                price: o.offeredPrice,
                quantity: o.offeredQuantity,
                timestamp: now,
                notes: 'Offer Rejected',
              },
            ],
          };
        } else {
          // Counter
          showToast(`Counter-offer of ₹${counterData?.price} sent!`);
          return {
            ...o,
            status: 'COUNTERED',
            counterPrice: counterData?.price,
            counterQuantity: counterData?.quantity,
            counterNotes: counterData?.notes,
            updatedAt: now,
            history: [
              ...o.history,
              {
                actionBy: currentUser.name,
                actionType: 'COUNTER',
                price: counterData?.price || o.offeredPrice,
                quantity: counterData?.quantity || o.offeredQuantity,
                timestamp: now,
                notes: counterData?.notes,
              },
            ],
          };
        }
      })
    );
  };

  // Update Transaction Stage
  const updateTransactionStage = (txId: string, newStage: TransactionStage, note?: string) => {
    const now = new Date().toISOString();
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== txId) return tx;

        let invoiceNum = tx.invoiceNumber;
        let invoiceDate = tx.invoiceGeneratedAt;
        let completedAt = tx.completedAt;

        if (newStage === 'INVOICE_GENERATED' && !invoiceNum) {
          invoiceNum = `INV-${tx.id.replace('SVX-', '')}`;
          invoiceDate = now;
        }

        if (newStage === 'TRANSACTION_CLOSED') {
          completedAt = now;
        }

        const updatedTx: TransactionRecord = {
          ...tx,
          stage: newStage,
          invoiceNumber: invoiceNum,
          invoiceGeneratedAt: invoiceDate,
          completedAt,
          timeline: [
            ...tx.timeline,
            {
              stage: newStage,
              timestamp: now,
              note: note || `Stage progressed to ${newStage.replace(/_/g, ' ')}`,
              updatedBy: currentUser.name,
            },
          ],
        };

        if (activeTransactionModal?.id === txId) {
          setActiveTransactionModal(updatedTx);
        }

        return updatedTx;
      })
    );

    showToast(`Trade ${txId} moved to stage: ${newStage.replace(/_/g, ' ')}`);
    addAuditLog('UPDATE_TRANSACTION_STAGE', 'TransactionRecord', txId, `Advanced transaction stage to ${newStage}`);
  };

  // Record Digital Weighment
  const recordDigitalWeighment = (txId: string, weighmentData: Omit<DigitalWeighment, 'id' | 'transactionId' | 'recordedAt'>) => {
    const now = new Date().toISOString();
    const weighmentRecord: DigitalWeighment = {
      ...weighmentData,
      id: `WGH-${String(Date.now()).slice(-6)}`,
      transactionId: txId,
      recordedAt: now,
    };

    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== txId) return tx;

        const finalAmount = Math.round(weighmentData.finalPayableWeightKg * tx.agreedPrice);

        const updated: TransactionRecord = {
          ...tx,
          weighment: weighmentRecord,
          finalTotalAmount: finalAmount,
          stage: 'ARRIVED_WEIGHMENT',
          timeline: [
            ...tx.timeline,
            {
              stage: 'ARRIVED_WEIGHMENT',
              timestamp: now,
              note: `Weighment Slip recorded: Gross ${weighmentData.grossWeightKg}kg, Tare ${weighmentData.tareWeightKg}kg, Net ${weighmentData.netWeightKg}kg. Final payable: ${weighmentData.finalPayableWeightKg}kg (₹${finalAmount.toLocaleString('en-IN')})`,
              updatedBy: currentUser.name,
            },
          ],
        };

        if (activeTransactionModal?.id === txId) {
          setActiveTransactionModal(updated);
        }
        return updated;
      })
    );

    showToast(`Digital weighment recorded for ${txId}! Net Weight: ${weighmentData.netWeightKg} kg`);
    addAuditLog('RECORD_DIGITAL_WEIGHMENT', 'DigitalWeighment', weighmentRecord.id, `Slip ${weighmentData.slipNumber} logged net weight ${weighmentData.netWeightKg}kg`);
  };

  // Update Logistics
  const updateLogistics = (txId: string, logistics: LogisticsDetails) => {
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== txId) return tx;
        const updated = { ...tx, logistics };
        if (activeTransactionModal?.id === txId) {
          setActiveTransactionModal(updated);
        }
        return updated;
      })
    );
    showToast(`Logistics updated for ${txId}: Vehicle ${logistics.vehicleNumber}`);
    addAuditLog('UPDATE_LOGISTICS', 'TransactionRecord', txId, `Assigned vehicle ${logistics.vehicleNumber}, driver ${logistics.driverName}`);
  };

  // Record Payment
  const recordPayment = (txId: string, status: PaymentStatus, note?: string) => {
    const now = new Date().toISOString();
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== txId) return tx;
        const nextStage: TransactionStage = status === 'paid' ? 'PAYMENT_COMPLETED' : tx.stage;

        const updated: TransactionRecord = {
          ...tx,
          paymentStatus: status,
          stage: nextStage,
          timeline: [
            ...tx.timeline,
            {
              stage: nextStage,
              timestamp: now,
              note: note || `Payment status marked as ${status.toUpperCase()}`,
              updatedBy: currentUser.name,
            },
          ],
        };
        if (activeTransactionModal?.id === txId) {
          setActiveTransactionModal(updated);
        }
        return updated;
      })
    );

    // Update Credit Ledger
    if (status === 'paid') {
      setCreditLedger((prev) =>
        prev.map((c) => (c.transactionId === txId ? { ...c, status: 'SETTLED', settledDate: now } : c))
      );
    }

    showToast(`Payment status updated to ${status.toUpperCase()} for ${txId}`);
    addAuditLog('RECORD_PAYMENT', 'TransactionRecord', txId, `Recorded payment status ${status}`);
  };

  // Raise Dispute
  const raiseDispute = (data: Omit<DisputeRecord, 'id' | 'status' | 'createdAt'>) => {
    const now = new Date().toISOString();
    const newDispute: DisputeRecord = {
      ...data,
      id: `DSP-2026-${String(disputes.length + 15).padStart(4, '0')}`,
      status: 'OPEN',
      createdAt: now,
    };

    setDisputes((prev) => [newDispute, ...prev]);

    // Mark transaction as disputed
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== data.transactionId) return tx;
        return {
          ...tx,
          isDisputed: true,
          disputeId: newDispute.id,
          stage: 'DISPUTED',
          paymentStatus: 'disputed',
          timeline: [
            ...tx.timeline,
            {
              stage: 'DISPUTED',
              timestamp: now,
              note: `Dispute filed by ${data.raisedByName}: ${data.category} (Claim: ₹${data.claimedAmount})`,
              updatedBy: currentUser.id,
            },
          ],
        };
      })
    );

    showToast(`Formal Dispute ${newDispute.id} submitted for Admin arbitration!`);
    addAuditLog('RAISE_DISPUTE', 'DisputeRecord', newDispute.id, `Dispute filed against ${data.againstName} for ₹${data.claimedAmount}`);
  };

  // Resolve Dispute
  const resolveDispute = (disputeId: string, decision: string, adjustedAmount?: number) => {
    const now = new Date().toISOString();
    setDisputes((prev) =>
      prev.map((d) => {
        if (d.id !== disputeId) return d;
        return {
          ...d,
          status: 'RESOLVED',
          resolutionDecision: decision,
          adjustedAmount,
          resolvedByAdminId: currentUser.id,
          resolvedAt: now,
        };
      })
    );

    // Unblock transaction
    const targetDispute = disputes.find((d) => d.id === disputeId);
    if (targetDispute) {
      setTransactions((prev) =>
        prev.map((tx) => {
          if (tx.id !== targetDispute.transactionId) return tx;
          return {
            ...tx,
            isDisputed: false,
            finalTotalAmount: adjustedAmount || tx.finalTotalAmount,
            stage: 'DELIVERY_ACCEPTED',
            paymentStatus: 'pending',
            timeline: [
              ...tx.timeline,
              {
                stage: 'DELIVERY_ACCEPTED',
                timestamp: now,
                note: `Dispute resolved by Admin: ${decision}`,
                updatedBy: currentUser.id,
              },
            ],
          };
        })
      );
    }

    showToast(`Dispute ${disputeId} resolved successfully!`);
    addAuditLog('RESOLVE_DISPUTE', 'DisputeRecord', disputeId, `Admin arbitration: ${decision}`);
  };

  // Submit Rating
  const submitRating = (ratingData: Omit<UserRating, 'id' | 'createdAt' | 'isVerifiedTransaction'>) => {
    const newRating: UserRating = {
      ...ratingData,
      id: `RAT-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      isVerifiedTransaction: true,
    };

    setRatings((prev) => [newRating, ...prev]);

    // Update Transaction Flag
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== ratingData.transactionId) return tx;
        return {
          ...tx,
          hasBuyerRated: ratingData.fromRole === 'trader' || ratingData.fromRole === 'retailer' ? true : tx.hasBuyerRated,
          hasSellerRated: ratingData.fromRole === 'farmer' || ratingData.fromRole === 'egg_trader' ? true : tx.hasSellerRated,
        };
      })
    );

    showToast(`Verified rating submitted!`);
    addAuditLog('SUBMIT_RATING', 'UserRating', newRating.id, `Submitted ${ratingData.overallRating}-star rating for verified transaction`);
  };

  // Update District Rate (Admin only)
  const updateDistrictMarketRate = (districtId: string, newRefRate: number) => {
    setMarketRates((prev) =>
      prev.map((m) => {
        if (m.id !== districtId) return m;
        const diff = newRefRate - m.previousDayRate;
        const changePct = Number(((diff / m.previousDayRate) * 100).toFixed(2));
        return {
          ...m,
          referenceRateNecc: newRefRate,
          indicativeMarketRate: Number((newRefRate * 1.015).toFixed(1)),
          suvrexaMarketIndex: Number((newRefRate * 1.012).toFixed(1)),
          changePct,
          updatedAt: 'Just Now',
        };
      })
    );
    showToast(`Market rate updated for ${districtId} to ₹${newRefRate}`);
    addAuditLog('UPDATE_DISTRICT_RATE', 'MarketRateDistrict', districtId, `Updated NECC reference rate to ₹${newRefRate}`);
  };

  // Trade Score Calculator
  const calculateTradeScore = (userId: string): number => {
    const userTrades = transactions.filter((t) => t.sellerId === userId || t.buyerId === userId);
    const closedCount = userTrades.filter((t) => t.stage === 'TRANSACTION_CLOSED').length;
    const disputeCount = disputes.filter((d) => d.againstUserId === userId).length;
    const userRatings = ratings.filter((r) => r.toUserId === userId);
    const avgRating = userRatings.length > 0 ? userRatings.reduce((a, b) => a + b.overallRating, 0) / userRatings.length : 4.8;

    let score = 85 + Math.min(closedCount * 0.5, 10) - disputeCount * 5 + (avgRating - 4.0) * 10;
    return Math.max(30, Math.min(100, Math.round(score)));
  };

  // Resolve Fraud Alert
  const resolveFraudAlert = (alertId: string, status: 'DISMISSED' | 'ACTION_TAKEN', notes?: string) => {
    setFraudAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status, adminNotes: notes || a.adminNotes } : a))
    );
    showToast(`Fraud alert marked as ${status}`);
    addAuditLog('RESOLVE_FRAUD_ALERT', 'FraudAlert', alertId, `Admin marked fraud risk as ${status}`);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  // Practical AI Price Predictor
  const getAIPricePrediction = (district: string, breed: string, weightKg: number) => {
    const isCountry = breed.includes('Natukodi');
    let basePrice = isCountry ? 255 : 122;

    if (district.includes('Hyderabad')) basePrice += 6;
    if (district.includes('Chittoor')) basePrice += 4;
    if (district.includes('East Godavari')) basePrice += 2;

    // Weight penalty/bonus (2.1 - 2.4 kg is prime)
    if (weightKg > 2.5) basePrice -= 2; // oversized bird discount
    if (weightKg < 1.9 && !isCountry) basePrice -= 3; // underweight

    const min = Math.round(basePrice - 2.5);
    const max = Math.round(basePrice + 3.0);

    return {
      min,
      max,
      recommendation: `Recommended asking range for ${district} (${breed}, ${weightKg}kg): ₹${min} - ₹${max}/kg. Strong hotel demand expected for Sunday peak pickup.`,
      confidence: 94,
    };
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        language,
        setLanguage,
        switchUserRole,
        switchUserById,
        allUsers,
        chickenListings,
        eggListings,
        demandListings,
        addChickenListing,
        addEggListing,
        createDemandListing,
        offers,
        sendOffer,
        respondToOffer,
        transactions,
        activeTransactionModal,
        setActiveTransactionModal,
        updateTransactionStage,
        recordDigitalWeighment,
        updateLogistics,
        recordPayment,
        disputes,
        raiseDispute,
        resolveDispute,
        ratings,
        submitRating,
        marketRates,
        priceHistory,
        updateDistrictMarketRate,
        creditLedger,
        calculateTradeScore,
        fraudAlerts,
        auditLogs,
        addAuditLog,
        resolveFraudAlert,
        notifications,
        markNotificationAsRead,
        clearAllNotifications,
        getAIPricePrediction,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
