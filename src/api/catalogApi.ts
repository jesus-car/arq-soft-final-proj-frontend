import { api } from './client';
import type { ProductResponse } from '../types';

export const catalogApi = {
  listProducts: (params?: { categoria?: string; nombre?: string }) => {
    const qs = new URLSearchParams();
    if (params?.categoria) qs.set('categoria', params.categoria);
    if (params?.nombre) qs.set('nombre', params.nombre);
    const query = qs.toString();
    return api.get<ProductResponse[]>(`/api/products${query ? `?${query}` : ''}`);
  },
};
