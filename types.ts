// --- Shared Types ---
// FIX: Added 'verifier' to DashboardView to support the verifier login flow and resolve type errors.
export type DashboardView = 'buyer' | 'seller' | 'cbam' | 'individual' | 'admin' | 'marketplace' | 'verifier';

// --- App-Wide Notification System ---
export interface AppNotification {
  id: string;
  text: string;
  timestamp: number;
  read: boolean;
  userType: DashboardView | 'all';
  type: 'inquiry' | 'sale' | 'status' | 'general';
}

// --- Buyer Dashboard & Common Types ---
export interface SummaryItem {
  icon: string;
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface BuyerProject {
  id: number;
  name: string;
  type: 'Forestry' | 'Renewable Energy' | 'Waste Management' | 'Methane Capture' | 'Solar Energy' | 'Afforestation';
  location: string;
  vintage: number;
  price: number;
  standard: 'VCS' | 'Gold Standard' | 'ACR';
  description: string;
  imageUrl: string;
  isFavorite?: boolean;
}

export interface PortfolioItem {
  id: string;
  projectName: string;
  credits: number;
  purchaseDate: string;
  status: 'Verified' | 'Pending' | 'Retired';
  txHash?: string;
}

export interface Transaction {
  id: string;
  date: string;
  projectName: string;
  amount: number;
  credits: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface ChatMessage {
    sender: 'user' | 'bot' | 'loading';
    text: string;
}

export interface CompanyInfo {
    name: string;
    industry: string;
    size: string;
    revenue: string;
    headquarters: string;
    website: string;
}

export interface AccountDetails {
    type: string;
    verificationStatus: 'Verified' | 'Pending';
    kycCompleted: boolean;
    membershipDuration: string;
}

export interface ContactInfo {
    primaryContact: string;
    designation: string;
    email: string;
    phone: string;
    address: string;
}

export interface SustainabilityGoal {
    name: string;
    target: number;
    current: number;
    description: string;
    preferredCreditTypes: string[];
    budget: number;
}

export interface UserProfile {
    companyInfo: CompanyInfo;
    accountDetails: AccountDetails;
    contactInfo: ContactInfo;
    sustainabilityGoals: SustainabilityGoal[];
}

// --- Seller Dashboard Types ---
export interface SellerProject {
    id: string;
    title: string;
    type: string;
    description?: string;
    location: string;
    pddFiles?: string[];
    certifyingBody?: string;
    generatedCredits: number;
    availableCredits: number;
    vintage: number;
    status: 'verified' | 'under_review' | 'pending' | 'registered' | 'issued credits';
    revenue: number;
    onChainStatus: 'not_deployed' | 'deployed' | 'audited' | 'verified';
    smartContractAddress?: string;
    tokenContractAddress?: string;
    tokenizedCredits: number;
}

export interface Inquiry {
    id: string;
    buyer: string;
    industry: string;
    message: string;
    timestamp: number;
}

export interface Notification {
    id: string;
    text: string;
    time: number;
}

export interface AnalyticsData {
    priceTrend: number[];
    months: string[];
    demand: {
        [key: string]: number;
    };
}

export interface KpiValueTrend {
    value: string;
    trend: number[];
}

export interface BuyerSatisfactionKpi {
    value: number;
    max: number;
}

export interface SellerKpis {
    averagePrice: KpiValueTrend;
    conversionRate: KpiValueTrend;
    buyerSatisfaction: BuyerSatisfactionKpi;
}

export interface SellerAppState {
    projects: SellerProject[];
    inquiries: Inquiry[];
    notifications: Notification[];
    rating: number;
    analytics: AnalyticsData;
    kpis: SellerKpis;
}

export interface AiSuggestion {
    suggestion: string;
    reasoning: string;
}

// --- Seller Profile ---
export interface SellerProfile {
    organizationName: string;
    contactName: string;
    contactEmail: string;
    website: string;
    address: string;
    bio: string;
}

// --- Individual Profile ---
export interface IndividualProfile {
    fullName: string;
    email: string;
    bio: string;
    notificationPreferences: {
        newMessages: boolean;
        daoActivity: boolean;
        weeklySummary: boolean;
    };
}


// --- CBAM Dashboard Types ---
export interface CbamStatCardData {
  title: string;
  value: string;
  icon: React.ReactNode;
}

export interface Supplier {
  name: string;
  product: string;
  country: string;
  emissions: number;
  status: 'Verified' | 'Pending' | 'Required';
  blockchainStatus: 'Anchored' | 'Pending' | 'Not Anchored';
}

export interface TimelineEvent {
  date: string;
  description: string;
}

export interface CbamDocument {
    name: string;
    status: 'Uploaded' | 'Pending' | 'Required';
    icon: React.ReactNode;
}

export interface ProgressItem {
    name: string;
    percentage: number;
}

export interface AuditTrailEvent {
    id: string;
    event: string;
    timestamp: string;
    txHash: string;
}

// --- Individual Dashboard Web3 Types ---
export interface DaoProposal {
    id: string;
    title: string;
    description: string;
    status: 'active' | 'passed' | 'failed';
    votesFor: number;
    votesAgainst: number;
    endDate: string;
}

export interface FootprintNft {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    dateEarned: string;
}

export interface MicroInvestmentProject {
    id:string;
    name: string;
    location: string;
    category: 'Afforestation' | 'Solar' | 'Wind';
    totalGoal: number;
    fundedAmount: number;
    apy: number; // Annual Percentage Yield
    imageUrl: string;
}

// --- Web3 Types ---
export interface BlockchainTransaction {
    txHash: string;
    type: 'Mint' | 'Burn' | 'Transfer' | 'Stake';
    amount: number;
    date: string;
    status: 'Completed' | 'Pending' | 'Failed';
}

export interface LastTransaction {
    type: 'Mint' | 'Swap' | 'Receive' | 'Send';
    description: string;
    date: string;
}

export interface TokenBalance {
    symbol: string;
    name: string;
    balance: number;
    value: number;
    logo: string;
    chain: 'Ethereum' | 'Polygon' | 'Base';
    lastTransaction?: LastTransaction;
}

export interface RetirementNFT {
    id: string;
    name: string;
    projectName: string;
    retiredAmount: number;
    imageUrl: string;
    date: string;
}

// --- Web3 Global Types ---
export interface Network {
  id: 'ethereum' | 'polygon' | 'base';
  name: string;
  icon: string;
  color: string;
}

export interface GasPrices {
  low: number;
  medium: number;
  high: number;
}

export interface Web3GuideTopic {
  title: string;
  content: string;
}

// --- Admin Dashboard Types ---
export interface AdminManagedUser {
  id: string;
  name: string;
  email: string;
  userType: 'Buyer' | 'Seller' | 'Individual';
  registrationDate: string;
  status: 'Verified' | 'Pending' | 'Suspended';
  lastLogin: string;
  recentActivity: {
      description: string;
      timestamp: string;
      icon: string;
  }[];
}

export interface AdminProjectForVerification {
    id: string;
    title: string;
    sellerName: string;
    type: string;
    location: string;
    submittedDate: string;
    description: string;
    documents: { name: string; url: string }[];
    status: 'Pending Assignment' | 'In Review' | 'Approved' | 'Rejected';
    assignee?: string;
    priority: 'High' | 'Medium' | 'Low';
}

// --- Verifier Dashboard Types ---
export interface VerifierProject {
    id: string;
    title: string;
    sellerName: string;
    submittedDate: string;
    description: string;
    documents: { name: string; url: string }[];
    status: 'Pending Review' | 'In Review' | 'Approved' | 'Rejected';
    priority: 'High' | 'Medium' | 'Low';
}


export type Theme = 'light' | 'dark';
