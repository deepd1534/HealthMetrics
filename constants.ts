import { Customer } from './types';

export const TIME_RANGES = ['MTD', 'QTD', 'YTD', 'Custom'] as const;

// Helper to generate history data
const generateHistory = (base: number, volatility: number, count: number = 12) => {
  return Array.from({ length: count }, (_, i) => ({
    date: `2024-${String(i + 1).padStart(2, '0')}-01`,
    value: Math.max(0, Math.floor(base + (Math.random() - 0.5) * volatility)),
  }));
};

const INDUSTRIES = ['Manufacturing', 'Logistics', 'Food & Beverage', 'Technology', 'Healthcare', 'Finance', 'Retail'];
const NAMES = [
  'Acme Corp', 'Globex Inc', 'Soylent Corp', 'Umbrella Corp', 'Stark Industries', 
  'Wayne Enterprises', 'Cyberdyne Systems', 'Massive Dynamic', 'Hooli', 'Initech', 
  'Pied Piper', 'Aperture Science', 'Black Mesa', 'Tyrell Corp', 'Oceanic Airlines'
];

export const MOCK_CUSTOMERS: Customer[] = NAMES.map((name, index) => {
  // Logic to ensure we have at least 2 inactive customers (the last two in the list)
  // plus a random chance for others.
  const forceInactive = index >= NAMES.length - 2;
  const status = forceInactive || Math.random() > 0.9 ? 'Inactive' : 'Active';
  
  const isGoodHealth = status === 'Active' && Math.random() > 0.4;
  const baseScore = status === 'Inactive' 
    ? 20 + Math.random() * 20 
    : (isGoodHealth ? 75 + Math.random() * 25 : 30 + Math.random() * 40);

  // Random join date within last 2 years
  const joinYear = Math.random() > 0.3 ? 2024 : 2023;
  const joinMonth = Math.floor(Math.random() * 12) + 1;
  const joinDate = `${joinYear}-${String(joinMonth).padStart(2, '0')}-15`;

  return {
    id: `c${index + 1}`,
    name,
    industry: INDUSTRIES[index % INDUSTRIES.length],
    status,
    joinDate,
    healthScore: Math.floor(baseScore),
    healthScoreTrend: { 
      value: Math.floor(baseScore - (Math.random() * 10 - 5)), 
      direction: Math.random() > 0.5 ? 'up' : 'down', 
      percentageChange: Number((Math.random() * 10 - 5).toFixed(1)) 
    },
    relationship: {
      csat: Number((3 + Math.random() * 2).toFixed(1)),
      csatTrend: { value: 0, direction: 'up', percentageChange: 2.1 },
      nps: Math.floor(-20 + Math.random() * 100),
      npsTrend: { value: 5, direction: 'up', percentageChange: 5 },
      sentiment: baseScore > 70 ? 'Positive' : baseScore > 40 ? 'Neutral' : 'Negative',
      avgResponseTime: `${(1 + Math.random() * 24).toFixed(1)}h`,
      history: generateHistory(4, 1),
    },
    financial: {
      mrr: Math.floor(1000 + Math.random() * 50000),
      mrrTrend: { value: 0, direction: 'up', percentageChange: 3.5 },
      arr: Math.floor(12000 + Math.random() * 600000),
      revenueChange: Number((Math.random() * 20 - 10).toFixed(1)),
      invoicesPaid: Math.floor(Math.random() * 12),
      invoicesTotal: 12,
      history: generateHistory(15000, 3000),
    },
    support: {
      openTickets: Math.floor(Math.random() * 20),
      openTicketsTrend: { value: 0, direction: 'down', percentageChange: -10 },
      escalations: Math.floor(Math.random() * 3),
      avgResolutionTime: `${Math.floor(4 + Math.random() * 40)}h`,
      history: generateHistory(8, 4),
    },
  };
});
