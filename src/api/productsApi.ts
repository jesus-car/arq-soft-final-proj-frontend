import { api } from './client';
import type { ProductDetailResponse, CreateProductRequest, UpdateProductRequest, PagedModelProductDetailResponse } from '../types';

export const productsApi = {
  list: (page = 0, size = 20) =>
    api.get<PagedModelProductDetailResponse>(`/api/admin/products?page=${page}&size=${size}`),
  create: (data: CreateProductRequest) =>
    api.post<ProductDetailResponse>('/api/admin/products', data),
  getById: (id: number) =>
    api.get<ProductDetailResponse>(`/api/admin/products/${id}`),
  update: (id: number, data: UpdateProductRequest) =>
    api.put<ProductDetailResponse>(`/api/admin/products/${id}`, data),
  delete: (id: number) =>
    api.delete<void>(`/api/admin/products/${id}`),
  activate: (id: number) =>
    api.patch<ProductDetailResponse>(`/api/admin/products/${id}/activate`),
  deactivate: (id: number) =>
    api.patch<ProductDetailResponse>(`/api/admin/products/${id}/deactivate`),
};
