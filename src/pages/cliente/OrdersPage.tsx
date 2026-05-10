import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { OrderResponse } from '../../types';
import { ordersApi } from '../../api/ordersApi';

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type OrderEstado = OrderResponse['estado'];

const estadoConfig: Record<OrderEstado, { label: string; bg: string; text: string }> = {
  PENDIENTE_PAGO: { label: 'Pendiente de pago', bg: 'rgba(217,119,6,0.1)', text: '#B45309' },
  PAGADO: { label: 'Pagado', bg: 'rgba(22,163,74,0.1)', text: '#15803D' },
  CANCELADO: { label: 'Cancelado', bg: 'rgba(61,43,31,0.08)', text: 'rgba(61,43,31,0.4)' },
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

// ---------------------------------------------------------------------------
// Skeleton
// ---------------------------------------------------------------------------

function SkeletonOrderCard() {
  return (
    <div className="bg-white rounded-xl border border-nv-green/10 p-4 mb-3 animate-pulse">
      <div className="flex justify-between items-center mb-3">
        <div className="h-4 bg-nv-cream rounded w-32" />
        <div className="h-5 bg-nv-cream rounded-full w-24" />
      </div>
      <div className="space-y-2 mb-3">
        <div className="h-3 bg-nv-cream rounded w-full" />
        <div className="h-3 bg-nv-cream rounded w-3/4" />
      </div>
      <div className="flex justify-end">
        <div className="h-5 bg-nv-cream rounded w-20" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Order card
// ---------------------------------------------------------------------------

interface OrderCardProps {
  order: OrderResponse;
}

function OrderCard({ order }: OrderCardProps) {
  const cfg = estadoConfig[order.estado];

  return (
    <div
      className="bg-white rounded-xl p-4 mb-3 transition-shadow duration-150 hover:shadow-sm"
      style={{ border: '1px solid rgba(61,43,31,0.08)' }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="font-semibold text-nv-brown text-sm">Pedido #{order.id}</p>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(61,43,31,0.4)' }}>{formatDate(order.fechaCreacion)}</p>
        </div>
        <span
          className="px-2.5 py-1 rounded-full text-xs font-medium shrink-0"
          style={{ background: cfg.bg, color: cfg.text }}
        >
          {cfg.label}
        </span>
      </div>

      {/* Items list */}
      <div className="space-y-1.5 mb-3">
        {order.items.map((item) => (
          <div key={item.productoId} className="flex items-center justify-between text-sm">
            <span className="text-nv-brown/80 leading-snug">
              {item.productoNombre}
              <span className="ml-1 text-nv-brown/40">× {item.cantidad}</span>
            </span>
            <span className="font-medium text-nv-brown shrink-0 ml-2">
              S/ {item.precioUnitario.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Financial summary */}
      <div
        className="pt-3 space-y-1 text-sm"
        style={{ borderTop: '1px solid rgba(61,43,31,0.07)' }}
      >
        <div className="flex justify-between text-nv-brown/50">
          <span>Subtotal</span>
          <span>S/ {order.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-nv-brown/50">
          <span>IGV (18%)</span>
          <span>S/ {order.igvAmount.toFixed(2)}</span>
        </div>
        {order.descuentoAplicado > 0 && (
          <div className="flex justify-between" style={{ color: '#15803D' }}>
            <span>Descuento</span>
            <span>−S/ {order.descuentoAplicado.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold text-nv-green pt-1">
          <span>Total</span>
          <span>S/ {order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Pending payment note */}
      {order.estado === 'PENDIENTE_PAGO' && (
        <p
          className="mt-3 text-xs px-3 py-2 rounded-lg"
          style={{ background: 'rgba(217,119,6,0.07)', color: '#B45309' }}
        >
          Pago pendiente de procesamiento.
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await ordersApi.listOrders();
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los pedidos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-nv-cream">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-8">

        {/* Page header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-6 rounded-full" style={{ background: '#C4704B' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(61,43,31,0.4)' }}>
              Mi cuenta
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
              fontWeight: 500,
              color: '#3D2B1F',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Mis Pedidos
          </h1>
          {!loading && orders.length > 0 && (
            <p className="mt-1.5 text-sm" style={{ color: 'rgba(61,43,31,0.45)' }}>
              {orders.length} {orders.length === 1 ? 'pedido' : 'pedidos'} registrados
            </p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-6 px-5 py-4 rounded-xl flex items-center justify-between animate-fade-in"
            style={{ background: 'rgba(196,112,75,0.1)', border: '1px solid rgba(196,112,75,0.25)' }}
          >
            <span className="text-sm" style={{ color: '#C4704B' }}>{error}</span>
            <button
              onClick={loadOrders}
              className="text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-70"
              style={{ color: '#C4704B' }}
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <>
            <SkeletonOrderCard />
            <SkeletonOrderCard />
            <SkeletonOrderCard />
          </>
        )}

        {/* Orders list */}
        {!loading && !error && orders.length > 0 && (
          <div className="animate-fade-in">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
            <div className="relative mb-6">
              <LeafIcon className="w-14 h-14 text-nv-terracotta/30" />
              <LeafIcon className="w-10 h-10 text-nv-green/30 absolute -top-3 left-6 rotate-[25deg]" />
            </div>
            <p className="font-serif text-nv-brown text-xl mb-2">Aún no tenés pedidos</p>
            <p className="text-nv-brown/50 text-sm mb-6">¡Explorá el catálogo y hacé tu primera compra!</p>
            <Link
              to="/catalogo"
              className="px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-150"
              style={{ background: '#C4704B' }}
            >
              Explorar catálogo
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
