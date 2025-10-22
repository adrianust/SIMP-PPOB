import apiClient from './axios';

export interface RegisterData {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UpdateProfileData {
  first_name: string;
  last_name: string;
}

export interface TopUpData {
  top_up_amount: number;
}

export interface TransactionData {
  service_code: string;
}

export const authService = {
  register: (data: RegisterData) => apiClient.post('/registration', data),
  login: (data: LoginData) => apiClient.post('/login', data),
};

export const profileService = {
  getProfile: () => apiClient.get('/profile'),
  updateProfile: (data: UpdateProfileData) => apiClient.put('/profile/update', data),
  updateProfileImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.put('/profile/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export const bannerService = {
  getBanners: () => apiClient.get('/banner'),
};

export const servicesService = {
  getServices: () => apiClient.get('/services'),
};

export const transactionService = {
  getBalance: () => apiClient.get('/balance'),
  topUp: (data: TopUpData) => apiClient.post('/topup', data),
  createTransaction: (data: TransactionData) => apiClient.post('/transaction', data),
  getTransactionHistory: (offset = 0, limit = 5) =>
    apiClient.get(`/transaction/history?offset=${offset}&limit=${limit}`),
};
