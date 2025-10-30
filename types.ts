
export type Category = string;

export interface Question {
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface Test {
  questions: Question[];
}

export interface Skill {
  id: number;
  title: string;
  category: Category;
  description: string;
  longDescription: string;
  videoUrl: string; // YouTube embed URL or data URL
  challenge: string;
  coins: number;
  thumbnailUrl: string;
  test?: Test;
}

export interface Certificate {
  id: string;
  userName: string;
  category: Category;
  issueDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  coins: number;
  completedSkillIds: number[];
  certificates: Certificate[];
  isAdmin?: boolean;
  isMonkMode?: boolean;
  upiId?: string;
  qrCodeImageUrl?: string;
  courierCode?: string;
  accountName?: string;
}

export interface Service {
  id: string;
  sellerId: string;
  category: Category;
  title: string;
  description: string;
  price?: number;
  portfolioImageUrls: string[];
}

export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'document';

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  timestamp: number;
  type: MessageType;
  text?: string;
  fileUrl?: string;
  fileName?: string;
}

export enum PaymentStatus {
    Pending = 'Pending',
    Completed = 'Completed',
}

export type Currency = 'USD' | 'INR' | 'EUR';

export type ExchangeRates = Record<Currency, number>;

export interface Payment {
    id: string;
    buyerId: string;
    sellerId: string;
    serviceId: string;
    amount: number; // Base amount in USD
    currency: Currency;
    date: string;
    status: PaymentStatus;
    paymentProofUrl?: string;
}

export interface Review {
  id: string;
  paymentId: string;
  reviewerId: string;
  sellerId: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
}

export interface Ad {
  id: string;
  name: string;
  adId: string;
  status: 'active' | 'inactive';
}

export interface AdMonkSettings {
  appId: string;
  ads: Ad[];
}


export type Page = 'home' | 'skills' | 'profile' | 'earn' | 'admin';