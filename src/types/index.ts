/**
 * Global TypeScript type definitions
 * for SMSLive247 Mobile App
 * Based on SMSLive247 API v5.0: https://smslive247api.readme.io/v5.0/reference/introduction
 */

// Navigation types
export type RootStackParamList = {
  index: undefined;
  splash: undefined;
  '(auth)': undefined;
  '(tabs)': undefined;
};

// SMSLive247 API Types (based on official API v5.0)
export interface SMSMessage {
  id: string;
  to: string;
  from: string;
  message: string;
  status: string;
  createdAt: string;
  credits: number;
  batchId?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  balance: number; // SMS credits balance
  status: string;
  createdAt: string;
  verified: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface SenderID {
  id: string;
  senderId: string;
  status: string;
  purpose: string;
  createdAt: string;
}

// Component Props Types
export interface BaseScreenProps {
  children?: React.ReactNode;
  loading?: boolean;
  error?: string | null;
}

// API Response Types (matching SMSLive247 API format)
export interface APIResponse<T = any> {
  data?: T;
  paging?: {
    pageNo: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
}

export interface APIError {
  code: number;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
}

// Form Types  
export interface LoginForm {
  username: string;
  password: string;
}

export interface SignUpForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}

export interface SendMessageForm {
  to: string;
  message: string;
  from?: string;
}