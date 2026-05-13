/**
 * Subscription & Payment Related Types
 */

export type SubscriptionPlan = 'free' | 'gold' | 'platinum' | 'diamond';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'upi' | 'wallet';

export interface SubscriptionPlanDetails {
  id: string;
  name: SubscriptionPlan;
  price: number;
  currency: string;
  duration: number; // in months
  features: SubscriptionFeature[];
  description: string;
  isPopular: boolean;
}

export interface SubscriptionFeature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  limit?: number;
}

export interface UserSubscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  startDate: string;
  endDate: string;
  isActive: boolean;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PremiumFeatures {
  unlimitedLikes: boolean;
  superLikes: number;
  viewWhoLikedYou: boolean;
  seeWhoViewedProfile: boolean;
  advancedFilters: boolean;
  premiumBadge: boolean;
  prioritySupport: boolean;
  videoCall: boolean;
}
