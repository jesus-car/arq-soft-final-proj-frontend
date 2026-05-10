import { api } from './client';
import type { CreateOrderRequest, OrderResponse, PaymentRequest, PaymentResponse } from '../types';

export const ordersApi = {
  listOrders: () => api.get<OrderResponse[]>('/api/orders'),
  createOrder: (data: CreateOrderRequest) => api.post<OrderResponse>('/api/orders', data),
  cancelOrder: (id: number) => api.delete<OrderResponse>(`/api/orders/${id}`),
  processPayment: (orderId: number, data: PaymentRequest) =>
    api.post<PaymentResponse>(`/api/orders/${orderId}/payment`, data),
};
