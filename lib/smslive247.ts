/**
 * SMSLive247 API v5.0 Service
 * Based on: https://smslive247api.readme.io/v5.0/reference/introduction
 */

const BASE_URL = 'https://api.smslive247.com/api/v5';

export interface SMSLive247Error {
  code: number;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
}

export interface APIResponse<T = any> {
  data?: T;
  paging?: {
    pageNo: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
}

export interface LoginRequest {
  username: string;
  password: string;
  parentID: string;
}

export interface LoginResponse {
  token: string;
  user: AccountDetails;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface AccountDetails {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  balance: number;
  status: string;
  createdAt: string;
  verified: boolean;
}

export interface SMSRequest {
  to: string;
  message: string;
  from?: string;
  deliveryTime?: string;
  routeID?: string;
}

export interface BatchSMSRequest {
  to: string[];
  message: string;
  from?: string;
  deliveryTime?: string;
  routeID?: string;
}

export interface SMSResponse {
  id: string;
  to: string;
  from: string;
  message: string;
  status: string;
  credits: number;
  createdAt: string;
  deliveredAt?: string;
  batchId?: string;
}

class SMSLive247API {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;
    
    const headers: { [key: string]: string } = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Add Authorization header if token is available
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const config: RequestInit = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData: SMSLive247Error = await response.json();
        throw new APIError(
          errorData.message || 'API request failed',
          response.status,
          errorData
        );
      }

      // Check if response has content
      const text = await response.text();
      if (!text) return {} as T;
      
      return JSON.parse(text);
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      
      // Network or parsing errors
      throw new APIError(
        'Network error or invalid response',
        0,
        { code: 0, message: 'Connection failed' }
      );
    }
  }

  /**
   * Login with username and password
   * POST /auth
   */
  async login(credentials: Omit<LoginRequest, 'parentID'>): Promise<APIResponse<LoginResponse>> {
    const loginData: LoginRequest = {
      ...credentials,
      parentID: 'a044b5a7-1147-45cb-871a-76546896c4f3', // Hardcoded ParentID as required by SMSLive247 API
    };

    return this.makeRequest('/auth', {
      method: 'POST',
      body: JSON.stringify({ dto: loginData }), // Wrap in dto field as required
    });
  }

  /**
   * Register a new user account  
   * POST /api/v5/auth/register
   */
  async register(userData: RegisterRequest): Promise<APIResponse<any>> {
    return this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  /**
   * Get account details
   * GET /api/v5/accounts/{accountId}
   * Use "self" for current account details
   */
  async getAccountDetails(accountId: string = 'self'): Promise<APIResponse<AccountDetails>> {
    return this.makeRequest(`/accounts/${accountId}`);
  }

  /**
   * Get list of accounts (for main accounts with sub-accounts)
   * GET /api/v5/accounts
   */
  async getAccounts(pageNo: number = 1, pageSize: number = 20): Promise<APIResponse<AccountDetails[]>> {
    const params = new URLSearchParams({
      pageNo: pageNo.toString(),
      pageSize: pageSize.toString(),
    });
    
    return this.makeRequest(`/accounts?${params}`);
  }

  /**
   * Send a single SMS
   * POST /api/v5/sms
   * https://smslive247api.readme.io/v5.0/reference/smsmessagesend
   */
  async sendSMS(data: SMSRequest): Promise<APIResponse<SMSResponse>> {
    return this.makeRequest('/sms', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * Send batch SMS to multiple recipients
   * POST /api/v5/sms/batch
   * https://smslive247api.readme.io/v5.0/reference/smsbatchcreate
   */
  async sendBatchSMS(data: BatchSMSRequest): Promise<APIResponse<SMSResponse>> {
    return this.makeRequest('/sms/batch', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * Get SMS messages list
   * GET /api/v5/sms
   * https://smslive247api.readme.io/v5.0/reference/smsmessagelist
   */
  async getMessages(pageNo: number = 1, pageSize: number = 20): Promise<APIResponse<SMSResponse[]>> {
    const params = new URLSearchParams({
      pageNo: pageNo.toString(),
      pageSize: pageSize.toString(),
    });
    
    return this.makeRequest(`/sms?${params}`);
  }

  /**
   * Get batch SMS messages list
   * GET /api/v5/sms/batch
   * https://smslive247api.readme.io/v5.0/reference/smsbatchlist
   */
  async getBatchMessages(pageNo: number = 1, pageSize: number = 20): Promise<APIResponse<SMSResponse[]>> {
    const params = new URLSearchParams({
      pageNo: pageNo.toString(),
      pageSize: pageSize.toString(),
    });
    
    return this.makeRequest(`/sms/batch?${params}`);
  }

  /**
   * Get specific SMS message by ID
   * GET /api/v5/sms/{messageId}
   * https://smslive247api.readme.io/v5.0/reference/smsmessageget
   */
  async getMessage(messageId: string): Promise<APIResponse<SMSResponse>> {
    return this.makeRequest(`/sms/${messageId}`);
  }

  /**
   * Get sender IDs
   * GET /api/v5/sender-ids
   */
  async getSenderIds(): Promise<APIResponse<any[]>> {
    return this.makeRequest('/sender-ids');
  }

  /**
   * Create sender ID
   * POST /api/v5/sender-ids
   */
  async createSenderId(data: {
    senderId: string;
    purpose: string;
  }): Promise<APIResponse<any>> {
    return this.makeRequest('/sender-ids', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export class APIError extends Error {
  public status: number;
  public errorData: SMSLive247Error;

  constructor(message: string, status: number, errorData: SMSLive247Error) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.errorData = errorData;
  }
}

// Create singleton instance
export const smsLive247API = new SMSLive247API();

// Helper function to validate token by testing account access
export const validateToken = async (token: string): Promise<boolean> => {
  try {
    smsLive247API.setToken(token);
    await smsLive247API.getAccountDetails();
    return true;
  } catch {
    return false;
  }
};