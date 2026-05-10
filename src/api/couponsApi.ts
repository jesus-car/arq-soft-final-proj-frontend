import { api } from './client';
import type { CouponDetailResponse, CreateCouponRequest, UpdateCouponRequest, PagedModelCouponDetailResponse } from '../types';

export const couponsApi = {
  list: (page = 0, size = 20) =>
    api.get<PagedModelCouponDetailResponse>(`/api/admin/coupons?page=${page}&size=${size}`),
  create: (data: CreateCouponRequest) =>
    api.post<CouponDetailResponse>('/api/admin/coupons', data),
  getById: (id: number) =>
    api.get<CouponDetailResponse>(`/api/admin/coupons/${id}`),
  update: (id: number, data: UpdateCouponRequest) =>
    api.put<CouponDetailResponse>(`/api/admin/coupons/${id}`, data),
  delete: (id: number) =>
    api.delete<void>(`/api/admin/coupons/${id}`),
  activate: (id: number) =>
    api.patch<CouponDetailResponse>(`/api/admin/coupons/${id}/activate`),
  deactivate: (id: number) =>
    api.patch<CouponDetailResponse>(`/api/admin/coupons/${id}/deactivate`),
};
