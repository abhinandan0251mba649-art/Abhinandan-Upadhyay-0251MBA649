export type SectionId =
  | 'overview'
  | 'business-model'
  | 'market-research'
  | 'competitors'
  | 'revenue-model'
  | 'financial-plan'
  | 'marketing'
  | 'operations'
  | 'mvp-strategy'
  | 'launch-plan'
  | 'growth'
  | 'risks'
  | 'investor-pitch';

export interface FinancialAssumptions {
  initialCapex: number; // INR one-time setup
  monthlyFixedCost: number; // INR monthly fixed expenses
  avgOrderValue: number; // INR average basket value
  grossMarginPct: number; // % product margin on MRP/selling price
  avgDeliveryFee: number; // INR collected per order (blended across free & paid)
  variableCostPerOrder: number; // INR packaging + UPI + rider split per order
  startingDailyOrders: number; // Month 1 daily order average
  monthlyOrderGrowthPct: number; // % monthly order growth Months 2-6
  activeDaysPerMonth: number; // Operating days per month (e.g. 28)
  passSubscribersMonth3: number; // CampusPass ₹49/mo subscribers by Month 3
}

export interface StarterSku {
  id: string;
  name: string;
  category: 'Snacks & Instant' | 'Beverages' | 'Stationery' | 'Personal Care' | 'Daily Needs';
  wholesaleCost: number;
  sellingPrice: number;
  unit: string;
  fastMoverNote: string;
}

export interface ValidationEntry {
  id: string;
  date: string;
  segment: 'Campus Hostel' | 'Nearby PG / Flat';
  painPoint: string;
  willingnessToPayFee: number;
  preferredSlot: string;
  notes: string;
}

export interface LaunchTask {
  id: string;
  week: 1 | 2 | 3 | 4;
  title: string;
  metricTarget: string;
  ownerAction: string;
}

export interface RiskItem {
  id: string;
  category: 'Operational' | 'Financial' | 'Competitive' | 'Campus Policy' | 'Customer';
  risk: string;
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  earlyWarning: string;
  mitigation: string;
}
