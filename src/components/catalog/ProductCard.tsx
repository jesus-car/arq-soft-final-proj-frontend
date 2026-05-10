import type { ProductResponse } from '../../types';

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" />
    </svg>
  );
}

const categoryBg: Record<string, string> = {
  SUPLEMENTO: 'bg-green-50',
  HERBAL: 'bg-emerald-50',
  AROMATERAPIA: 'bg-purple-50',
  COSMETICO: 'bg-rose-50',
  COSMÉTICO: 'bg-rose-50',
};

interface ProductCardProps {
  product: ProductResponse;
  onBuy: (product: ProductResponse) => void;
}

export function ProductCard({ product, onBuy }: ProductCardProps) {
  const bgClass = categoryBg[product.categoria] ?? 'bg-nv-cream';
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 10;
  const formattedPrice = `S/ ${product.precio.toFixed(2)}`;

  return (
    <div
      className="bg-white rounded-2xl border border-nv-green/20 hover:shadow-lg hover:border-nv-green transition-all duration-200 flex flex-col overflow-hidden"
    >
      {/* Illustration area */}
      <div className={`${bgClass} relative flex items-center justify-center py-6`}>
        {/* Category badge */}
        <span
          className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-medium"
          style={{ background: 'rgba(196,112,75,0.1)', color: '#C4704B' }}
        >
          {product.categoria}
        </span>

        {/* Botanical decoration */}
        <div className="relative opacity-30">
          <LeafIcon className="w-16 h-16 text-nv-green" />
          <LeafIcon className="w-10 h-10 text-nv-terracotta/70 absolute -top-2 -left-4 rotate-[-20deg]" />
          <LeafIcon className="w-8 h-8 text-nv-green/70 absolute top-2 left-7 rotate-[15deg]" />
        </div>
      </div>

      {/* Body */}
      <div className="px-4 pt-4 pb-2 flex-1 flex flex-col gap-1">
        <h3
          className="font-serif font-semibold text-nv-brown leading-snug"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.nombre}
        </h3>
        <p
          className="text-sm text-nv-brown/60 leading-relaxed"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.descripcion}
        </p>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-3 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-nv-green font-bold text-lg leading-tight">{formattedPrice}</span>
          {isLowStock && (
            <span className="text-xs font-medium text-amber-600 mt-0.5">
              Últimas {product.stock} unidades
            </span>
          )}
          {isOutOfStock && (
            <span className="text-xs font-medium text-red-500 mt-0.5">Sin stock</span>
          )}
        </div>

        <button
          onClick={() => onBuy(product)}
          disabled={isOutOfStock}
          className="px-4 py-2 text-sm text-white rounded-full transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          style={{ background: '#C4704B' }}
          onMouseEnter={(e) => {
            if (!isOutOfStock) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(196,112,75,0.85)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#C4704B';
          }}
        >
          Comprar
        </button>
      </div>
    </div>
  );
}
