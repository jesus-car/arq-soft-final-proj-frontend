import { useEffect, useState } from 'react';
import type { ProductResponse } from '../../types';
import { catalogApi } from '../../api/catalogApi';
import { ProductCard } from '../../components/catalog/ProductCard';
import { PurchaseModal } from '../../components/catalog/PurchaseModal';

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

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4-4" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Skeleton card
// ---------------------------------------------------------------------------

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-nv-green/10 overflow-hidden animate-pulse">
      <div className="bg-nv-cream h-36" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-nv-cream rounded w-3/4" />
        <div className="h-3 bg-nv-cream rounded w-full" />
        <div className="h-3 bg-nv-cream rounded w-5/6" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-5 bg-nv-cream rounded w-20" />
          <div className="h-8 bg-nv-cream rounded-full w-24" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function CatalogPage() {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchName, setSearchName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedProduct, setSelectedProduct] = useState<ProductResponse | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await catalogApi.listProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar el catálogo');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // -------------------------------------------------------------------------
  // Derived state (client-side filtering)
  // -------------------------------------------------------------------------

  const categories = ['Todos', ...Array.from(new Set(products.map((p) => p.categoria))).sort()];

  const filtered = products.filter((p) => {
    const matchesName = searchName.trim() === '' || p.nombre.toLowerCase().includes(searchName.toLowerCase());
    const matchesCat = selectedCategory === 'Todos' || p.categoria === selectedCategory;
    return matchesName && matchesCat;
  });

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <div className="min-h-[calc(100vh-64px)] bg-nv-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        {/* Page header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-6 rounded-full" style={{ background: '#C4704B' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(61,43,31,0.4)' }}>
              Farmacia Botánica
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 500,
              color: '#3D2B1F',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Catálogo de Productos
          </h1>
          <p className="mt-1.5 text-sm" style={{ color: 'rgba(61,43,31,0.5)' }}>
            Descubrí nuestra línea completa de productos naturales para el bienestar de tu familia.
          </p>
        </div>

        {/* Search + filters */}
        <div className="mb-6 space-y-3 animate-fade-in">
          {/* Search input */}
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgba(61,43,31,0.35)' }} />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-nv-brown focus:outline-none transition-all duration-150"
              style={{
                background: 'white',
                border: '1.5px solid rgba(61,43,31,0.15)',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.3)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.15)')}
            />
          </div>

          {/* Category filters */}
          {!loading && categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-150"
                  style={
                    selectedCategory === cat
                      ? { background: '#C4704B', color: 'white' }
                      : { background: 'white', color: 'rgba(61,43,31,0.6)', border: '1.5px solid rgba(61,43,31,0.15)' }
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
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
              onClick={loadProducts}
              className="text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-70"
              style={{ color: '#C4704B' }}
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Product grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onBuy={setSelectedProduct} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
            <div className="relative mb-6">
              <LeafIcon className="w-16 h-16 text-nv-green/40" />
              <LeafIcon className="w-10 h-10 text-nv-terracotta/30 absolute -top-2 -left-4 rotate-[-20deg]" />
            </div>
            <p className="font-serif text-nv-brown text-xl mb-2">No hay productos disponibles</p>
            <p className="text-nv-brown/50 text-sm">
              {searchName || selectedCategory !== 'Todos'
                ? 'Probá con otros filtros de búsqueda.'
                : 'Volvé más tarde para ver nuestro catálogo.'}
            </p>
            {(searchName || selectedCategory !== 'Todos') && (
              <button
                onClick={() => { setSearchName(''); setSelectedCategory('Todos'); }}
                className="mt-4 px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-150"
                style={{ background: '#C4704B' }}
              >
                Limpiar filtros
              </button>
            )}
          </div>
        )}
      </div>

      {/* Purchase modal */}
      <PurchaseModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
