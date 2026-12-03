import axios, { type AxiosError, type AxiosRequestConfig } from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const message =
      error.response?.data?.message ||
      (error.request ? 'Unable to connect to the backend server.' : error.message);

    return Promise.reject(new Error(message));
  }
);

export const api = {
  get: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    const { data } = await apiClient.get<T>(url, config);
    return data;
  },
  post: async <T, D = unknown>(url: string, body?: D, config?: AxiosRequestConfig): Promise<T> => {
    const { data } = await apiClient.post<T>(url, body, config);
    return data;
  },
  put: async <T, D = unknown>(url: string, body?: D, config?: AxiosRequestConfig): Promise<T> => {
    const { data } = await apiClient.put<T>(url, body, config);
    return data;
  },
  patch: async <T, D = unknown>(url: string, body?: D, config?: AxiosRequestConfig): Promise<T> => {
    const { data } = await apiClient.patch<T>(url, body, config);
    return data;
  },
  delete: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    const { data } = await apiClient.delete<T>(url, config);
    return data;
  },
};

