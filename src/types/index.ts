export type UserRole = 'farmer' | 'trader' | 'retailer' | 'egg_trader' | 'admin';

export type Language = 'en' | 'te';

export type VerificationStatus = 'verified' | 'partially_verified' | 'unverified' | 'expired';

export type CommodityType = 'chicken' | 'egg';

export type ChickenBreed = 'Ross' | 'Cobb 430' | 'Cobb 500' | 'Hubbard' | 'Natukodi (Country)' | 'Sonali' | 'Layer / Cull Bird';

export type EggType = 'White Commercial' | 'Brown Farm' | 'Country / Free Range' | 'Hatching';

export type EggSize = 'Small' | 'Medium' | 'Large' | 'Extra Large' | 'Small (<45g)' | 'Medium (45-53g)' | 'Large (53-60g)' | 'Extra Large (>60g)';

export type EggGrade = 'A' | 'B';

export type DisputeCategory =
  | 'WEIGHT_MISMATCH'
  | 'EXCESSIVE_MORTALITY'
  | 'DISEASE_QUALITY_ISSUE'
  | 'PAYMENT_DEFAULT'
  | 'LATE_DELIVERY'
  | 'PRICE_BREACH'
  | 'NON_DELIVERY'
  | 'weight_mismatch'
  | 'excessive_mortality'
  | 'disease_quality'
  | 'payment_default'
  | 'logistics_delay';

export type PaymentTerm = 'Immediate UPI / Cash' | '1 Day' | '3 Days' | '7 Days' | '15 Days Credit' | 'Escrow Deposit';

export type TransactionStage =
  | 'OFFER_RECEIVED'
  | 'OFFER_ACCEPTED'
  | 'ORDER_CONFIRMED'
  | 'PICKUP_SCHEDULED'
  | 'LOADING_STARTED'
  | 'IN_TRANSIT'
  | 'ARRIVED_AT_DESTINATION'
  | 'ARRIVED_WEIGHMENT'
  | 'WEIGHMENT_RECORDED'
  | 'DELIVERY_ACCEPTED'
  | 'INVOICE_GENERATED'
  | 'PAYMENT_PENDING'
  | 'PAYMENT_COMPLETED'
  | 'TRANSACTION_CLOSED'
  | 'DISPUTED'
  | 'CANCELLED';

export type OfferRecord = TradeOffer;

export type PaymentStatus = 'pending' | 'partially_paid' | 'paid' | 'overdue' | 'disputed';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface LocationGeo {
  state: string;
  district: string;
  mandal: string;
  village: string;
  approxDistanceKm?: number;
  latitude?: number;
  longitude?: number;
}

export interface FarmShed {
  id: string;
  shedNumber: string;
  capacity: number;
  currentBirdCount: number;
  breed: ChickenBreed;
  birdAgeDays: number;
  avgWeightKg: number;
}

export interface UserProfile {
  id: string;
  name: string;
  nameTe?: string;
  phone: string;
  email?: string;
  role: UserRole;
  businessName: string;
  businessNameTe?: string;
  location: LocationGeo;
  gstin?: string;
  fssaiNumber?: string;
  verificationStatus: VerificationStatus;
  tradeScore: number; // 0 - 100
  totalTradesCompleted: number;
  ratingAvg: number;
  totalRatingsCount: number;
  avatarUrl: string;
  joinedDate: string;
  isDemo?: boolean;

  // Role specific extensions
  farmCapacity?: number;
  numberOfSheds?: number;
  sheds?: FarmShed[];
  dailyEggCapacity?: number;
  traderCategories?: string[];
  purchaseCapacityPerDay?: number;
  creditLimit: number;
  currentOutstanding: number;
  kycDocumentsVerified: boolean;
}

export interface ChickenListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  farmName: string;
  location: LocationGeo;
  breed: ChickenBreed;
  birdCount: number;
  availableBirdCount: number;
  avgLiveWeightKg: number;
  weightRange: string; // e.g. "2.1 - 2.4 kg"
  birdAgeDays: number;
  askingPricePerKg: number;
  minPricePerKg?: number;
  preferredPaymentType: PaymentTerm;
  creditDaysAllowed: number;
  availabilityDate: string;
  pickupTimeWindow: string; // e.g. "05:00 AM - 10:00 AM"
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string;
  expiresAt: string;
  createdAt: string;
  isActive: boolean;
  notes?: string;
  aiSuggestedPriceRange?: { min: number; max: number };
}

export interface EggListing {
  id: string;
  sellerId: string;
  sellerName: string;
  farmName: string;
  location: LocationGeo;
  eggType: EggType;
  size: EggSize;
  grade: 'A' | 'B';
  trayCount: number; // 30 eggs per tray
  cartonCount: number; // 210 or 360 eggs
  totalEggCount: number;
  productionDate: string;
  packingDate: string;
  breakageAllowancePct: number; // e.g. 0.5%
  pricePerEgg: number;
  pricePerTray: number;
  preferredPaymentType: PaymentTerm;
  creditDaysAllowed: number;
  deliveryLocationOptions: string;
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string;
  expiresAt: string;
  createdAt: string;
  isActive: boolean;
  notes?: string;
}

export interface DemandListing {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerRole: 'trader' | 'retailer' | 'egg_trader';
  commodity: CommodityType;
  breedOrType: string;
  requiredQuantity: number; // Bird count or Egg count
  quantityUnit: 'birds' | 'trays' | 'eggs' | 'tons';
  targetWeightKg?: number;
  weightRange?: string;
  requiredDate: string;
  requiredTime: string;
  maxAcceptablePrice: number; // per kg or per egg
  location: LocationGeo;
  preferredPaymentType: PaymentTerm;
  creditDaysExpected: number;
  buyerVerificationStatus: VerificationStatus;
  createdAt: string;
  expiresAt: string;
  isActive: boolean;
  fulfilledQuantity?: number;
}

export interface TradeOffer {
  id: string;
  listingId: string;
  listingType: CommodityType | 'demand';
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderTradeScore: number;
  receiverId: string;
  receiverName: string;
  receiverRole: UserRole;
  offeredQuantity: number;
  offeredPrice: number; // per kg or per egg
  offeredPickupDate: string;
  offeredPaymentTerm: PaymentTerm;
  creditDays: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COUNTERED' | 'EXPIRED';
  counterPrice?: number;
  counterQuantity?: number;
  counterNotes?: string;
  history: {
    actionBy: string;
    actionType: 'ORIGINAL_OFFER' | 'COUNTER' | 'ACCEPT' | 'REJECT';
    price: number;
    quantity: number;
    timestamp: string;
    notes?: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface DigitalWeighment {
  id: string;
  transactionId: string;
  weighbridgeName: string;
  slipNumber: string;
  grossWeightKg: number;
  tareWeightKg: number;
  netWeightKg: number;
  expectedWeightKg: number;
  weightDifferenceKg: number;
  totalLoadedBirdCount: number;
  mortalityBirdCount: number;
  mortalityWeightKg: number;
  rejectedBirdCount: number;
  rejectedWeightKg: number;
  finalPayableWeightKg: number;
  finalPayableBirdCount: number;
  buyerVerified: boolean;
  sellerVerified: boolean;
  recordedAt: string;
  slipPhotoUrl?: string;
}

export interface LogisticsDetails {
  vehicleNumber: string;
  vehicleType: 'Tata Ace (Chota Hathi)' | 'Canter (14ft)' | 'Canter (17ft)' | 'Multi-Axle Truck' | 'Auto' | 'Self Pickup';
  driverName: string;
  driverPhone: string;
  loadingStatus: 'NOT_STARTED' | 'LOADING' | 'LOADED' | 'SEALED';
  transitStatus: 'PENDING' | 'IN_TRANSIT' | 'ARRIVED_AT_DESTINATION' | 'DELIVERED';
  estimatedArrival: string;
  actualArrival?: string;
  gpsTrackingEnabled: boolean;
  currentCheckpoint?: string;
}

export interface TransactionRecord {
  id: string; // SVX-2026-AP-000XXX
  commodity: CommodityType;
  breedOrType: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerLocation: LocationGeo;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  buyerLocation: LocationGeo;
  quantity: number;
  quantityUnit: string;
  agreedPrice: number;
  estimatedTotalAmount: number;
  finalTotalAmount?: number;
  stage: TransactionStage;
  paymentStatus: PaymentStatus;
  paymentTerm: PaymentTerm;
  creditDays: number;
  dueDate: string;
  createdAt: string;
  pickupScheduledDate: string;
  weighment?: DigitalWeighment;
  logistics?: LogisticsDetails;
  invoiceNumber?: string;
  invoiceGeneratedAt?: string;
  completedAt?: string;
  isDisputed: boolean;
  disputeId?: string;
  hasBuyerRated: boolean;
  hasSellerRated: boolean;
  timeline: {
    stage: TransactionStage;
    timestamp: string;
    note: string;
    updatedBy: string;
  }[];
}

export interface UserRating {
  id: string;
  transactionId: string;
  fromUserId: string;
  fromUserName: string;
  fromRole: UserRole;
  toUserId: string;
  overallRating: number; // 1-5
  productAccuracy: number;
  paymentReliability: number;
  communication: number;
  deliveryPunctuality: number;
  weightHonesty: number;
  reviewComment: string;
  createdAt: string;
  isVerifiedTransaction: boolean;
}

export interface DisputeRecord {
  id: string; // DSP-2026-XXXX
  transactionId: string;
  raisedByUserId: string;
  raisedByName: string;
  raisedByRole: UserRole;
  againstUserId: string;
  againstName: string;
  category:
    | 'WEIGHT_MISMATCH'
    | 'EXCESSIVE_MORTALITY'
    | 'DISEASE_QUALITY_ISSUE'
    | 'PAYMENT_DEFAULT'
    | 'LATE_DELIVERY'
    | 'PRICE_BREACH'
    | 'NON_DELIVERY';
  description: string;
  claimedAmount: number;
  evidenceUrls: string[];
  status: 'OPEN' | 'UNDER_REVIEW' | 'EVIDENCE_REQUESTED' | 'RESOLVED' | 'CLOSED';
  resolutionDecision?: string;
  adjustedAmount?: number;
  resolvedByAdminId?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface CreditLedgerEntry {
  id: string;
  userId: string;
  transactionId: string;
  counterPartyName: string;
  type: 'DEBIT' | 'CREDIT'; // Debit: credit used/extended, Credit: payment received
  amount: number;
  dueDate: string;
  settledDate?: string;
  status: 'CURRENT' | 'OVERDUE' | 'SETTLED' | 'WRITTEN_OFF';
  daysOverdue: number;
  notes?: string;
  createdAt: string;
}

export interface MarketRateDistrict {
  id: string;
  state: string;
  district: string;
  commodity: CommodityType;
  breedOrType: string;
  referenceRateNecc: number; // NECC / official base
  indicativeMarketRate: number; // platform calculated
  sellerAvgAsk: number;
  buyerAvgBid: number;
  executedMedianRate: number;
  suvrexaMarketIndex: number; // Weighted trimmed index
  previousDayRate: number;
  changePct: number;
  volumeTonsToday: number;
  verifiedTransactionsCount: number;
  updatedAt: string;
}

export interface PriceHistoryPoint {
  date: string;
  referenceRate: number;
  executedRate: number;
  suvrexaIndex: number;
  volumeBirdsOrTrays: number;
}

export interface FraudAlert {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  type:
    | 'PRICE_OUTLIER_MANIPULATION'
    | 'UNUSUAL_HIGH_VOLUME'
    | 'FREQUENT_CANCELLATIONS'
    | 'DUPLICATE_DEVICE_DETECTED'
    | 'SUSPICIOUS_UNVERIFIED_CLAIM'
    | 'CREDIT_DEFAULT_SPIKE';
  riskLevel: RiskLevel;
  description: string;
  detectedAt: string;
  status: 'NEW' | 'INVESTIGATING' | 'DISMISSED' | 'ACTION_TAKEN';
  adminNotes?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  userRole: string;
  targetEntity: string;
  targetId: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  titleTe?: string;
  body: string;
  bodyTe?: string;
  type:
    | 'OFFER'
    | 'TRANSACTION'
    | 'PRICE_ALERT'
    | 'WEIGHMENT'
    | 'PAYMENT'
    | 'DISPUTE'
    | 'VERIFICATION'
    | 'FRAUD';
  linkTarget?: string;
  isRead: boolean;
  createdAt: string;
}
