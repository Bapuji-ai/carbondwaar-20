import type { SummaryItem, BuyerProject, PortfolioItem, Transaction, UserProfile, SellerAppState, CbamStatCardData, Supplier, TimelineEvent, CbamDocument, ProgressItem, DashboardView, BlockchainTransaction, TokenBalance, RetirementNFT, AuditTrailEvent, DaoProposal, FootprintNft, MicroInvestmentProject, Network, GasPrices, Web3GuideTopic, AdminManagedUser, AdminProjectForVerification, SellerProfile, IndividualProfile, AppNotification, VerifierProject } from './types';
import React from 'react';

// --- Common Constants ---
export const DASHBOARD_USER_DETAILS: Record<DashboardView, { name: string; type: string; email: string }> = {
    buyer: { name: "Ananya Sharma", type: "Buyer Account", email: "ananya.sharma@example.com" },
    seller: { name: "Rajesh Kumar", type: "Seller Account", email: "rajesh.kumar@example.com" },
    cbam: { name: "Chen Importing", type: "CBAM Reporter", email: "contact@chenimporting.com" },
    individual: { name: "Priya Sharma", type: "Individual User", email: "priya.sharma@example.com" },
    admin: { name: "Admin User", type: "Administrator", email: "abhishukla7734@gmail.com" },
    // FIX: Added 'verifier' to satisfy the Record<DashboardView, ...> type.
    verifier: { name: "Prakash Iyer", type: "Verification Body", email: "p.iyer@tuv.com" },
    marketplace: { name: "Marketplace Viewer", type: "Public Access", email: "viewer@example.com" },
};

export const DASHBOARD_METADATA: Record<DashboardView, { title: string; icon: string }> = {
    buyer: { title: "Buyer Dashboard", icon: "fa-shopping-cart" },
    seller: { title: "Seller Dashboard", icon: "fa-tags" },
    cbam: { title: "CBAM Compliance", icon: "fa-globe-europe" },
    individual: { title: "Individual Rewards", icon: "fa-award" },
    admin: { title: "Admin Panel", icon: "fa-user-shield" },
    // FIX: Added 'verifier' to satisfy the Record<DashboardView, ...> type.
    verifier: { title: "Verifier Dashboard", icon: "fa-check-double" },
    marketplace: { title: "Marketplace", icon: "fa-store" },
};

// FIX: Export mock notifications to be used in App.tsx state
export const MOCK_NOTIFICATIONS_DATA: AppNotification[] = [
  { id: 'n1', userType: 'seller', type: 'status', text: 'Your project "Bhadla Solar Park" has been approved.', timestamp: Date.now() - 43200000, read: false },
  { id: 'n2', userType: 'seller', type: 'inquiry', text: 'New inquiry from GreenTech Solutions for 5,000 credits.', timestamp: Date.now() - 86400000, read: false },
  { id: 'n3', userType: 'seller', type: 'sale', text: 'Sale successful! 1,000 credits sold to EcoFriendly Corp.', timestamp: Date.now() - 172800000, read: true },
  { id: 'n4', userType: 'buyer', type: 'sale', text: 'Your purchase of 7,500 credits for "Amazon Rainforest Conservation" is complete.', timestamp: Date.now() - 259200000, read: false },
  { id: 'n5', userType: 'buyer', type: 'status', text: 'Your retirement request for 500 credits has been processed.', timestamp: Date.now() - 345600000, read: true },
  { id: 'n6', userType: 'seller', type: 'status', text: 'The verification for "Sundarbans Mangrove Afforestation" is now "In Review".', timestamp: Date.now() - 60000, read: false },
];


// --- Buyer Dashboard Constants ---
export const SUMMARY_DATA: SummaryItem[] = [
  { icon: 'fa-solid fa-leaf', title: 'Available Credits', value: '48,500 tCO₂e', change: '+12.5%', isPositive: true },
  { icon: 'fa-solid fa-wallet', title: 'Portfolio Value', value: '₹7,35,00,000.00', change: '+8.2%', isPositive: true },
  { icon: 'fa-solid fa-bullseye', title: 'Goal Progress', value: '30%', change: '7,500 / 25,000 tCO₂e', isPositive: true },
];

export const PROJECTS_DATA: BuyerProject[] = [
  { id: 1, name: 'Amazon Rainforest Conservation', type: 'Forestry', location: 'Brazil', vintage: 2022, price: 15.50, standard: 'VCS', description: 'A project focused on preventing deforestation and promoting biodiversity.', imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop', isFavorite: false },
  { id: 2, name: 'Himalayan Wind Power Farm', type: 'Renewable Energy', location: 'India', vintage: 2023, price: 18.75, standard: 'Gold Standard', description: 'Harnessing wind energy to provide clean power to remote mountain communities.', imageUrl: 'https://images.unsplash.com/photo-1622379324316-3c00c7e260e4?q=80&w=800&auto=format&fit=crop', isFavorite: true },
  { id: 3, name: 'Urban Landfill Gas Capture', type: 'Methane Capture', location: 'USA', vintage: 2022, price: 12.00, standard: 'ACR', description: 'Capturing and converting harmful methane emissions from a major landfill.', imageUrl: 'https://images.unsplash.com/photo-1579750114995-1f99c8524d35?q=80&w=800&auto=format&fit=crop', isFavorite: false },
  { id: 4, name: 'Community Biogas Project', type: 'Waste Management', location: 'Vietnam', vintage: 2023, price: 14.25, standard: 'Gold Standard', description: 'Converting agricultural waste into clean cooking fuel for rural households.', imageUrl: 'https://images.unsplash.com/photo-1593959602198-992a5a585148?q=80&w=800&auto=format&fit=crop', isFavorite: false },
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  { id: 'P001', projectName: 'Himalayan Wind Power Farm', credits: 5000, purchaseDate: '2023-08-15', status: 'Verified' },
  { id: 'P002', projectName: 'Amazon Rainforest Conservation', credits: 10000, purchaseDate: '2023-09-01', status: 'Verified' },
  { id: 'P003', projectName: 'Urban Landfill Gas Capture', credits: 2500, purchaseDate: '2023-10-20', status: 'Pending' },
  { id: 'P004', projectName: 'Amazon Rainforest Conservation', credits: 7500, purchaseDate: '2023-11-05', status: 'Retired', txHash: '0x1a2b...c3d4' },
];

export const TRANSACTIONS_DATA: Transaction[] = [
    { id: 'T001', date: '2023-11-05', projectName: 'Amazon Rainforest Conservation', amount: 123750.00, credits: 7500, status: 'Completed' },
    { id: 'T002', date: '2023-10-20', projectName: 'Urban Landfill Gas Capture', amount: 30000.00, credits: 2500, status: 'Pending' },
];

export const USER_PROFILE_DATA: UserProfile = {
    companyInfo: { name: 'GreenTech Solutions Pvt. Ltd.', industry: 'Information Technology', size: '501-1000 employees', revenue: '₹500 Cr+', headquarters: 'Bengaluru, India', website: 'www.greentech.com' },
    accountDetails: { type: 'Corporate Buyer', verificationStatus: 'Verified', kycCompleted: true, membershipDuration: '2 years, 3 months' },
    contactInfo: { primaryContact: 'Ananya Sharma', designation: 'Sustainability Manager', email: 'ananya.sharma@greentech.com', phone: '+91 98765 43210', address: '123 Tech Park, Whitefield, Bengaluru, 560066' },
    sustainabilityGoals: [ { name: 'Annual Carbon Offset Goal', target: 25000, current: 7500, description: 'Achieve carbon neutrality for Scope 1 & 2 emissions.', preferredCreditTypes: ['Forestry', 'Renewable Energy'], budget: 50000000 } ],
};

export const PRICE_TREND_DATA = [
  { name: 'Jan', price: 14.5 }, { name: 'Feb', price: 14.8 }, { name: 'Mar', price: 15.2 }, { name: 'Apr', price: 15.1 }, { name: 'May', price: 15.5 }, { name: 'Jun', price: 15.9 },
  { name: 'Jul', price: 16.2 }, { name: 'Aug', price: 16.1 }, { name: 'Sep', price: 16.5 }, { name: 'Oct', price: 16.8 }, { name: 'Nov', price: 17.2 }, { name: 'Dec', price: 17.5 },
];

export const PORTFOLIO_DISTRIBUTION_DATA = [
  { name: 'Forestry', value: 17500, fill: '#008348' },
  { name: 'Renewable Energy', value: 5000, fill: '#3b82f6' },
  { name: 'Methane Capture', value: 2500, fill: '#f97316' },
];

export const GOAL_PROGRESS_DATA = [ { name: 'Goal', Target: 25000, Retired: 7500 } ];

export const PORTFOLIO_VALUE_HISTORY = [
    { name: 'Jan', value: 6.80 }, { name: 'Feb', value: 6.95 }, { name: 'Mar', value: 7.02 }, { name: 'Apr', value: 6.98 }, { name: 'May', value: 7.15 }, { name: 'Jun', value: 7.21 },
];

// --- Buyer Web3 Hub Constants ---
export const WEB3_TOKEN_BALANCES: TokenBalance[] = [
  { symbol: 'CDE', name: 'Carbon Dwaar Eco', balance: 12500.50, value: 145.50, logo: '/cd-logo.svg', chain: 'Polygon', lastTransaction: { type: 'Mint', description: 'Minted 5,000 CDE', date: '2024-06-20' } },
  { symbol: 'USDC', name: 'USD Coin', balance: 50000.00, value: 83.50, logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=029', chain: 'Polygon', lastTransaction: { type: 'Receive', description: 'Received 25,000 USDC', date: '2024-06-18' } },
  { symbol: 'wETH', name: 'Wrapped Ether', balance: 10.5, value: 292250.00, logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=029', chain: 'Ethereum', lastTransaction: { type: 'Swap', description: 'Swapped 5,000 CDE for 2.5 wETH', date: '2024-06-15' } },
  { symbol: 'MATIC', name: 'Polygon', balance: 15000, value: 58.45, logo: 'https://cryptologos.cc/logos/polygon-matic-logo.svg?v=029', chain: 'Polygon', lastTransaction: { type: 'Send', description: 'Sent 1,000 MATIC', date: '2024-06-22' } },
];

export const RETIREMENT_NFTS: RetirementNFT[] = [
    { id: 'nft1', name: 'Retirement #0012', projectName: 'Amazon Rainforest', retiredAmount: 500, imageUrl: 'https://images.unsplash.com/photo-1505872343925-6364e0a42440?q=80&w=300&auto=format&fit=crop', date: '2023-11-05' },
    { id: 'nft2', name: 'Retirement #0025', projectName: 'Himalayan Wind', retiredAmount: 1000, imageUrl: 'https://images.unsplash.com/photo-1621243769455-c277983ea15d?q=80&w=300&auto=format&fit=crop', date: '2024-01-20' },
    { id: 'nft3', name: 'Retirement #0048', projectName: 'Community Biogas', retiredAmount: 250, imageUrl: 'https://images.unsplash.com/photo-1618472635338-e3a51684c311?q=80&w=300&auto=format&fit=crop', date: '2024-03-10' },
];

// --- Seller Dashboard Constants ---
export const SELLER_INITIAL_STATE: SellerAppState = {
    projects: [
        { 
            id: 'p1', 
            title: 'Bhadla Solar Park', 
            type: 'Solar Energy', 
            vintage: 2023, 
            location: 'Rajasthan, India', 
            certifyingBody: 'VCS', 
            status: 'verified', 
            availableCredits: 15000, 
            generatedCredits: 20000, 
            revenue: 27000000,
            description: 'A large-scale solar power project located in the Bhadla Solar Park, contributing to India\'s renewable energy goals by generating clean electricity and reducing carbon emissions.',
            pddFiles: ['Bhadla_Solar_PDD_v1.2.pdf', 'Verification_Report_2023.pdf'],
            onChainStatus: 'verified',
            smartContractAddress: '0x1234567890abcdef1234567890abcdef12345678',
            tokenContractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
            tokenizedCredits: 5000,
        },
        { 
            id: 'p2', 
            title: 'Sundarbans Mangrove Afforestation', 
            type: 'Afforestation', 
            vintage: 2024, 
            location: 'West Bengal, India', 
            certifyingBody: 'Gold Standard', 
            status: 'under_review', 
            availableCredits: 10000, 
            generatedCredits: 10000, 
            revenue: 0,
            description: 'This project focuses on the restoration and conservation of mangrove forests in the Sundarbans, a UNESCO World Heritage site. It aims to sequester carbon, protect coastal communities from storm surges, and enhance biodiversity.',
            pddFiles: ['Sundarbans_Mangrove_PDD_v1.0.pdf'],
            onChainStatus: 'deployed',
            smartContractAddress: '0x555566667777888899990000aaaabbbbccccdddd',
            tokenContractAddress: undefined,
            tokenizedCredits: 0,
        },
        { 
            id: 'p3', 
            title: 'Methane Capture from Landfill', 
            type: 'Methane Capture', 
            vintage: 2023, 
            location: 'Delhi, India', 
            certifyingBody: 'VCS', 
            status: 'verified', 
            availableCredits: 5000, 
            generatedCredits: 5000, 
            revenue: 8000000,
            description: 'Captures methane gas, a potent greenhouse gas, from a major urban landfill and converts it into electricity, reducing emissions and providing a source of renewable energy.',
            pddFiles: ['Delhi_Landfill_PDD_v2.1.pdf', 'Monitoring_Report_Q4_2023.pdf'],
            onChainStatus: 'audited',
            smartContractAddress: '0x7890123456789012345678901234567890123456',
            tokenContractAddress: '0xfedcba9876543210fedcba9876543210fedcba98',
            tokenizedCredits: 0,
        },
    ],
    inquiries: [
        { id: 'i1', buyer: 'GreenTech Solutions', industry: 'IT', message: 'We are interested in purchasing 5000 credits from your solar project.', timestamp: Date.now() - 86400000 },
        { id: 'i2', buyer: 'EcoFriendly Corp', industry: 'Manufacturing', message: 'Could you provide more details on the verification report for the mangrove project?', timestamp: Date.now() - 172800000 },
    ],
    notifications: [
        { id: 'n1', text: 'Your project "Bhadla Solar Park" has been successfully verified.', time: Date.now() - 43200000 },
        { id: 'n2', text: 'New inquiry from GreenTech Solutions.', time: Date.now() - 86400000 },
    ],
    rating: 4.8,
    analytics: {
        priceTrend: [16, 16.5, 17, 16.8, 17.2, 17.5],
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        demand: { 'Solar Energy': 60, 'Afforestation': 30, 'Methane Capture': 10 },
    },
    kpis: {
        averagePrice: { value: '₹1,780', trend: [1750, 1760, 1755, 1780, 1775, 1790] },
        conversionRate: { value: '25%', trend: [22, 24, 23, 26, 25, 28] },
        buyerSatisfaction: { value: 4.8, max: 5 },
    },
};

// --- Seller Profile Constants ---
export const SELLER_PROFILE_DATA: SellerProfile = {
    organizationName: 'Surya Energy Pvt. Ltd.',
    contactName: 'Rajesh Kumar',
    contactEmail: 'rajesh.kumar@example.com',
    website: 'https://suryaenergy.example.com',
    address: '123 Solar Way, Jaipur, Rajasthan, 302017',
    bio: 'Pioneering large-scale solar energy projects in India to combat climate change and provide clean power.'
};

// --- Individual Profile Constants ---
export const INDIVIDUAL_PROFILE_DATA: IndividualProfile = {
    fullName: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    bio: 'An environmentally conscious individual dedicated to making a positive impact through personal actions and community involvement.',
    notificationPreferences: {
        newMessages: true,
        daoActivity: true,
        weeklySummary: false,
    }
};


export const BLOCKCHAIN_TRANSACTIONS_DATA: BlockchainTransaction[] = [
    { txHash: '0xabc...123', type: 'Mint', amount: 5000, date: '2024-06-15', status: 'Completed' },
    { txHash: '0xdef...456', type: 'Stake', amount: 2000, date: '2024-06-16', status: 'Completed' },
    { txHash: '0xghi...789', type: 'Transfer', amount: 1000, date: '2024-06-18', status: 'Pending' },
    { txHash: '0xjkl...012', type: 'Burn', amount: 500, date: '2024-06-20', status: 'Completed' },
];

// --- CBAM Dashboard Constants ---
export const DEFAULT_EMISSIONS: { [key: string]: { direct: number; indirect: number } } = {
  cement: { direct: 0.766, indirect: 0.011 }, iron_steel: { direct: 2.07, indirect: 0.17 }, aluminum: { direct: 1.24, indirect: 10.9 },
  fertilizers: { direct: 3.5, indirect: 0.3 }, hydrogen: { direct: 9.8, indirect: 0.2 }, electricity: { direct: 0.45, indirect: 0 },
};
export const EU_ETS_PRICE = 85.50;
export const SUPPLIERS_DATA: Supplier[] = [
  { name: 'Acme Steel Ltd.', product: 'Hot-rolled steel', country: 'India', emissions: 2.45, status: 'Verified', blockchainStatus: 'Anchored' },
  { name: 'Global Cement Co.', product: 'Portland cement', country: 'China', emissions: 0.87, status: 'Pending', blockchainStatus: 'Pending' },
  { name: 'Euro Aluminum', product: 'Primary aluminum', country: 'Russia', emissions: 11.2, status: 'Required', blockchainStatus: 'Not Anchored' },
];
export const TIMELINE_DATA: TimelineEvent[] = [
  { date: 'October 1, 2023', description: 'CBAM Transitional Period Started - Reporting Only' },
  { date: 'January 31, 2025', description: 'Q4 2024 Report Due' },
  { date: 'January 1, 2026', description: 'CBAM Definitive Period Begins - Financial Obligations Start' },
];

export const AUDIT_TRAIL_DATA: AuditTrailEvent[] = [
    { id: 'ev004', event: 'Quarterly Report Submitted via Smart Contract', timestamp: '2024-04-30 11:05:12 UTC', txHash: '0x3a2b...9d8e' },
    { id: 'ev003', event: '5,000 CBAM Certificates Minted (CDE-CBAM-24)', timestamp: '2024-04-01 09:22:45 UTC', txHash: '0x1c4f...7b6a' },
    { id: 'ev002', event: 'Emissions Data Anchored for Acme Steel Ltd.', timestamp: '2024-03-22 14:50:03 UTC', txHash: '0x9f8e...3c2d' },
    { id: 'ev001', event: 'CBAM Compliance Smart Contract Deployed', timestamp: '2024-01-15 10:00:00 UTC', txHash: '0x7d6c...1a0b' },
];

const FileIcon = React.createElement('i', { className: 'fa-solid fa-file' });
const ChartLineIcon = React.createElement('i', { className: 'fa-solid fa-chart-line' });
const CertificateIcon = React.createElement('i', { className: 'fa-solid fa-certificate' });
const IndustryIcon = React.createElement('i', { className: 'fa-solid fa-industry' });
const ReceiptIcon = React.createElement('i', { className: 'fa-solid fa-receipt' });

export const DOCUMENTS_DATA: CbamDocument[] = [
    { name: 'Installation Details', status: 'Uploaded', icon: FileIcon },
    { name: 'Emissions Data', status: 'Pending', icon: ChartLineIcon },
    { name: 'Verification Certificate', status: 'Required', icon: CertificateIcon },
    { name: 'Production Routes', status: 'Uploaded', icon: IndustryIcon },
    { name: 'Carbon Tax Receipts', status: 'Pending', icon: ReceiptIcon },
];
export const PROGRESS_DATA: ProgressItem[] = [
    { name: 'Data Collection', percentage: 85 }, { name: 'Verification', percentage: 60 }, { name: 'Reporting', percentage: 40 },
];

// --- Individual Dashboard Web3 Constants ---
export const INDIVIDUAL_TOKEN_BALANCES: TokenBalance[] = [
  { symbol: 'CDE', name: 'Carbon Dwaar Eco', balance: 1250, value: 1.0, logo: 'leaf', chain: 'Polygon', lastTransaction: { type: 'Receive', description: 'Weekly mission reward', date: '2024-07-01' } },
  { symbol: 'CDG', name: 'Carbon Dwaar Governance', balance: 500, value: 2.5, logo: 'gavel', chain: 'Polygon', lastTransaction: { type: 'Receive', description: 'Registration bonus', date: '2024-06-25' } },
];

export const DAO_PROPOSALS: DaoProposal[] = [
    { id: 'prop1', title: 'Fund a new solar project in Rajasthan', description: 'Allocate 50,000 CDE from the community fund to a new 1MW solar farm project.', status: 'active', votesFor: 12500, votesAgainst: 3400, endDate: '2024-07-15' },
    { id: 'prop2', title: 'Increase rewards for EV purchase verification', description: 'Double the CDE reward from 500 to 1000 for users who verify an EV purchase.', status: 'passed', votesFor: 25000, votesAgainst: 1200, endDate: '2024-06-30' },
    { id: 'prop3', title: 'Change DAO voting quorum to 10%', description: 'Lower the required voting participation from 20% to 10% for a proposal to be valid.', status: 'failed', votesFor: 5000, votesAgainst: 15000, endDate: '2024-06-20' },
];

export const FOOTPRINT_NFTS: FootprintNft[] = [
    { id: 'nft1', name: 'Solar Starter', description: 'Earned for verifying a rooftop solar installation.', imageUrl: 'https://images.unsplash.com/photo-1623864114251-811c23573713?q=80&w=200&auto=format&fit=crop', dateEarned: '2024-01-15' },
    { id: 'nft2', name: 'EV Pioneer', description: 'Earned for verifying an electric vehicle purchase.', imageUrl: 'https://images.unsplash.com/photo-1617704548623-34037656616a?q=80&w=200&auto=format&fit=crop', dateEarned: '2024-02-02' },
    { id: 'nft3', name: 'Tree Planter', description: 'Earned for participating in a tree planting initiative.', imageUrl: 'https://images.unsplash.com/photo-1542601906-8e50c1b97973?q=80&w=200&auto=format&fit=crop', dateEarned: '2024-03-21' },
    { id: 'nft4', name: 'Compost Champion', description: 'Earned for logging 3 months of composting.', imageUrl: 'https://images.unsplash.com/photo-1604245634821-18a7e4c35b43?q=80&w=200&auto=format&fit=crop', dateEarned: '2024-05-01' },
];

export const MICRO_INVESTMENT_PROJECTS: MicroInvestmentProject[] = [
    { id: 'inv1', name: 'Mangrove Afforestation, Sundarbans', location: 'West Bengal', category: 'Afforestation', totalGoal: 500000, fundedAmount: 325000, apy: 8.5, imageUrl: 'https://images.unsplash.com/photo-1590622214343-22532470a137?q=80&w=400&auto=format&fit=crop' },
    { id: 'inv2', name: 'Community Solar Grid, Tamil Nadu', location: 'Tamil Nadu', category: 'Solar', totalGoal: 1000000, fundedAmount: 450000, apy: 7.2, imageUrl: 'https://images.unsplash.com/photo-1508933546524-d13b52a55986?q=80&w=400&auto=format&fit=crop' },
    { id: 'inv3', name: 'Kutch Wind Farm Expansion', location: 'Gujarat', category: 'Wind', totalGoal: 2500000, fundedAmount: 2100000, apy: 6.8, imageUrl: 'https://images.unsplash.com/photo-1544244015-0d1a44a7b458?q=80&w=400&auto=format&fit=crop' },
];

// --- Web3 Global Constants ---
export const NETWORKS: Network[] = [
    { id: 'ethereum', name: 'Ethereum', icon: 'fab fa-ethereum', color: 'text-gray-500' },
    { id: 'polygon', name: 'Polygon', icon: 'fa-solid fa-draw-polygon', color: 'text-purple-500' },
    { id: 'base', name: 'Base', icon: 'fa-solid fa-clone', color: 'text-sky-500' },
];

export const MOCK_GAS_PRICES: Record<Network['id'], GasPrices> = {
    ethereum: { low: 25, medium: 35, high: 50 },
    polygon: { low: 30, medium: 45, high: 60 },
    base: { low: 0.1, medium: 0.2, high: 0.3 },
};

export const WEB3_GUIDE_TOPICS: Web3GuideTopic[] = [
    {
        title: "What is a Web3 Wallet?",
        content: "A Web3 wallet (like MetaMask or Trust Wallet) is a digital wallet that allows you to store, manage, and interact with cryptocurrencies and decentralized applications (dApps) on the blockchain. Unlike a traditional bank account, you have full control over your funds, secured by a private key. It's your passport to the decentralized web."
    },
    {
        title: "What is 'Gas'?",
        content: "Gas refers to the fee required to conduct a transaction or execute a contract on a blockchain, like Ethereum. Gas prices are denominated in small fractions of the network's native cryptocurrency (e.g., Gwei for Ethereum). The more complex a transaction, the more gas it requires. You pay gas to compensate miners/validators for the computational energy needed to process and secure your transaction on the blockchain."
    },
    {
        title: "Transaction Security Best Practices",
        content: "1. Never share your seed phrase or private key. Anyone with it can access your funds. 2. Double-check wallet addresses before sending transactions; they are irreversible. 3. Beware of phishing scams. Do not click on suspicious links or connect your wallet to untrusted sites. 4. Use a hardware wallet for significant funds to add an extra layer of security."
    },
    {
        title: "Understanding Networks",
        content: "Blockchains like Ethereum, Polygon, and Base are different networks. Think of them as separate financial systems. Your assets exist on a specific network, so make sure your wallet is set to the correct one before making a transaction to avoid losing funds."
    }
];

// --- Admin Dashboard Constants ---
export const ADMIN_TEAM_MEMBERS = [
    { id: 'admin1', name: 'Rohan Gupta' },
    { id: 'admin2', name: 'Priya Singh' },
    { id: 'admin3', name: 'Amit Patel' },
    { id: 'verifier1', name: 'Prakash Iyer'},
];

export const ADMIN_MANAGED_USERS: AdminManagedUser[] = [
  { id: 'usr001', name: "Ananya Sharma", email: "ananya.sharma@example.com", userType: 'Buyer', registrationDate: '2023-11-15', status: 'Verified', lastLogin: '2024-07-15 10:30 AM', recentActivity: [{ description: 'Purchased 500 credits', timestamp: '2 hours ago', icon: 'fa-shopping-cart' }, { description: 'Viewed Himalayan Wind Farm', timestamp: '1 day ago', icon: 'fa-search' }] },
  { id: 'usr002', name: "Rajesh Kumar", email: "rajesh.kumar@example.com", userType: 'Seller', registrationDate: '2023-10-20', status: 'Verified', lastLogin: '2024-07-14 08:00 PM', recentActivity: [{ description: 'Updated Bhadla Solar Park project', timestamp: '1 day ago', icon: 'fa-edit' }] },
  { id: 'usr003', name: "Priya Sharma", email: "priya.sharma@example.com", userType: 'Individual', registrationDate: '2024-01-05', status: 'Verified', lastLogin: '2024-07-15 01:15 PM', recentActivity: [{ description: 'Logged EV purchase action', timestamp: '5 hours ago', icon: 'fa-leaf' }] },
  { id: 'usr004', name: "Eco Innovators Inc.", email: "contact@ecoinnovate.com", userType: 'Seller', registrationDate: '2024-06-25', status: 'Pending', lastLogin: '2024-07-12 09:00 AM', recentActivity: [{ description: 'Submitted new project for verification', timestamp: '3 days ago', icon: 'fa-file-upload' }] },
  { id: 'usr005', name: "Green Future Corp.", email: "procurement@greenfuture.com", userType: 'Buyer', registrationDate: '2024-07-01', status: 'Pending', lastLogin: '2024-07-10 11:45 AM', recentActivity: [] },
  { id: 'usr006', name: "Climate Conscious Ltd.", email: "accounts@climate.com", userType: 'Buyer', registrationDate: '2023-12-01', status: 'Suspended', lastLogin: '2024-05-20 03:20 PM', recentActivity: [{ description: 'Account suspended due to policy violation', timestamp: '2 months ago', icon: 'fa-exclamation-triangle' }] },
];

export const ADMIN_PROJECTS_FOR_VERIFICATION: AdminProjectForVerification[] = [
    {
        id: 'proj_verify_01',
        title: 'Ganga River Cleanup Initiative',
        sellerName: 'Eco Innovators Inc.',
        type: 'Water Restoration',
        location: 'Varanasi, India',
        submittedDate: '2024-06-28',
        description: 'A large-scale project focused on cleaning a 50km stretch of the Ganga river, involving community participation and advanced filtration technology.',
        documents: [
            { name: 'Project_Design_Document.pdf', url: '#' },
            { name: 'Environmental_Impact_Assessment.pdf', url: '#' },
            { name: 'Community_Endorsement_Letters.zip', url: '#' },
        ],
        status: 'Pending Assignment',
        priority: 'High',
    },
    {
        id: 'proj_verify_02',
        title: 'Thar Desert Reforestation',
        sellerName: 'Sustainable Futures Ltd.',
        type: 'Afforestation',
        location: 'Rajasthan, India',
        submittedDate: '2024-07-02',
        description: 'Planting 1 million native, drought-resistant trees in the Thar desert region to combat desertification and create a carbon sink.',
        documents: [
            { name: 'Reforestation_PDD.pdf', url: '#' },
            { name: 'Verification_Report_Initial.pdf', url: '#' },
        ],
        status: 'In Review',
        assignee: 'Prakash Iyer',
        priority: 'Medium',
    },
     {
        id: 'proj_verify_03',
        title: 'Waste-to-Energy Plant',
        sellerName: 'Urban Solutions',
        type: 'Waste Management',
        location: 'Mumbai, India',
        submittedDate: '2024-07-10',
        description: 'A new plant to process 500 tons of municipal solid waste daily, generating electricity and reducing landfill burden.',
        documents: [ { name: 'Project_Proposal.pdf', url: '#' } ],
        status: 'Pending Assignment',
        priority: 'Low',
    },
];

export const VERIFIER_PROJECTS_DATA: VerifierProject[] = ADMIN_PROJECTS_FOR_VERIFICATION
    .filter(p => p.assignee === 'Prakash Iyer' || p.status === 'Pending Assignment')
    .map(p => ({
        ...p,
        status: p.status === 'Pending Assignment' ? 'Pending Review' : p.status,
    }));
