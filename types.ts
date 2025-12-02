
export type Role = 'brand' | 'influencer';

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  email: string;
  location: string;
}

export interface SocialLinks {
  instagram?: string;
  tiktok?: string;
  twitter?: string;
  youtube?: string;
  linkedin?: string;
  facebook?: string;
}

export interface InfluencerProfile extends User {
  role: 'influencer';
  handle: string;
  bio?: string;
  niche: string[];
  followers: number;
  engagementRate: number;
  minRate: number;
  portfolio: string[];
  rating: number;
  reviewCount: number;
  website?: string;
  socialLinks?: SocialLinks;
  aboutMe?: string;
}

export interface BrandProfile extends User {
  role: 'brand';
  companyName: string;
  industry: string;
  companySize?: string;
  foundedYear?: string;
  website?: string;
  description?: string;
  values?: string[];
  socialLinks?: SocialLinks;
  coverImage?: string;
}

export type UserProfile = InfluencerProfile | BrandProfile;

export interface Campaign {
  id: string;
  brandId: string;
  brandName: string;
  brandAvatar: string;
  title: string;
  description: string;
  niche: string[];
  budget: string;
  deadline: string;
  location: string;
  postedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  read: boolean;
}

export interface ChatSession {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
}

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  targetId: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  type: 'credit' | 'debit';
  counterparty: string;
}

export type FilterState = {
  niche: string | null;
  minFollowers: number;
  minEngagement: number;
  maxRate: number;
};
