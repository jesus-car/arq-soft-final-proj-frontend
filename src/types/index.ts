export const ROLES = {
  ADMIN: "admin",
  VENDEDOR: "vendedor",
  CLIENTE: "cliente",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export interface User {
  id: string;
  username: string;
  email: string;
  nombre: string;
  role: Role;
}

export interface AuthResponse {
  username: string;
  token: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  userType: string;
}

// Coupons
export interface CouponDetailResponse {
  id: number;
  codigo: string;
  descuentoPorcentaje: number;
  activo: boolean;
  fechaVencimiento: string;
  fechaCreacion: string;
}

export interface CreateCouponRequest {
  codigo: string;
  descuentoPorcentaje: number;
  activo: boolean;
  fechaVencimiento: string;
}

export interface UpdateCouponRequest {
  codigo?: string;
  descuentoPorcentaje?: number;
  activo?: boolean;
  fechaVencimiento?: string;
}

export interface PageMetadata {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface PagedModelCouponDetailResponse {
  content: CouponDetailResponse[];
  page: PageMetadata;
}

// Products
export interface ProductDetailResponse {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
  activo: boolean;
  fechaCreacion: string;
  fechaActualizacion: string;
}

export interface CreateProductRequest {
  nombre: string;
  descripcion: string;
  precio: number;
  stock?: number;
  categoria: string;
  activo: boolean;
}

export interface UpdateProductRequest {
  nombre?: string;
  descripcion?: string;
  precio?: number;
  stock?: number;
  categoria?: string;
  activo?: boolean;
}

export interface PagedModelProductDetailResponse {
  content: ProductDetailResponse[];
  page: PageMetadata;
}

// Catalog (public products)
export interface ProductResponse {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
}

// Orders
export interface OrderItemRequest {
  productoId: number;
  cantidad: number;
}

export interface CreateOrderRequest {
  items: OrderItemRequest[];
  direccionEntrega: string;
  distrito: string;
  referencia?: string;
  codigoCupon?: string;
}

export interface OrderItemResponse {
  productoId: number;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotalItem: number;
}

export interface OrderResponse {
  id: number;
  estado: 'PENDIENTE_PAGO' | 'PAGADO' | 'CANCELADO';
  subtotal: number;
  igvAmount: number;
  total: number;
  descuentoAplicado: number;
  direccionEntrega: string;
  distrito: string;
  referencia?: string;
  codigoCupon?: string;
  fechaCreacion: string;
  items: OrderItemResponse[];
}

export interface PaymentRequest {
  metodoPago: 'EFECTIVO' | 'TARJETA_CREDITO' | 'TARJETA_DEBITO' | 'TRANSFERENCIA';
  cardNumber: string;
  holder: string;
  cvv: string;
  expiry: string;
  tipoComprobante?: 'BOLETA' | 'FACTURA';
  rucEmpresa?: string;
}

export interface ReceiptResponse {
  id: number;
  tipo: 'BOLETA' | 'FACTURA';
  numero: string;
  fechaEmision: string;
}

export interface PaymentResponse {
  estado: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
  codigoConfirmacion?: string;
  numeroOperacion?: string;
  order: OrderResponse;
  receipt?: ReceiptResponse;
}