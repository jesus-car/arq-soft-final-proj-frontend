import { useEffect, useState } from "react";
import { productsApi } from "../../api/productsApi";
import { ProductTable } from "../../components/products/ProductTable";
import { ProductModal } from "../../components/products/ProductModal";
import type { ProductDetailResponse } from "../../types";

function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function SpinnerIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductDetailResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductDetailResponse | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productsApi.list(currentPage, 20);
      setProducts(response.content);
      setTotalPages(response.page.totalPages);
      setTotalElements(response.page.totalElements);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProducts(); }, [currentPage]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleToggle = async (id: number, newActivo: boolean) => {
    const previous = [...products];
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, activo: newActivo } : p)));
    try {
      if (newActivo) await productsApi.activate(id);
      else await productsApi.deactivate(id);
    } catch (err) {
      setProducts(previous);
      setError(err instanceof Error ? err.message : "Error al actualizar producto");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return;
    try {
      await productsApi.delete(id);
      loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar producto");
    }
  };

  const handleModalSuccess = () => {
    setSuccessMessage(editingProduct ? "Producto actualizado con éxito" : "Producto creado con éxito");
    loadProducts();
  };

  return (
    <div className="min-h-[calc(100vh-68px)] bg-nv-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        {/* Success */}
        {successMessage && (
          <div
            className="mb-6 px-5 py-4 rounded-xl flex items-center gap-3 animate-fade-in"
            style={{ background: "rgba(76,138,89,0.1)", border: "1px solid rgba(76,138,89,0.25)" }}
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10l4 4 8-8" />
            </svg>
            <span className="text-sm font-medium" style={{ color: "#4A8A59" }}>{successMessage}</span>
          </div>
        )}

        {/* Page header */}
        <div className="flex items-start justify-between mb-8 animate-fade-in">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1 h-6 rounded-full" style={{ background: "#C4704B" }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(61,43,31,0.4)" }}>
                Administración
              </span>
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 500, color: "#3D2B1F", margin: 0, lineHeight: 1.2 }}>
              Gestión de Productos
            </h1>
            {!loading && totalElements > 0 && (
              <p className="mt-1.5 text-sm" style={{ color: "rgba(61,43,31,0.45)" }}>
                {totalElements} {totalElements === 1 ? "producto" : "productos"} en total
              </p>
            )}
          </div>

          <button
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-300 shrink-0"
            style={{ background: "#C4704B", letterSpacing: "0.02em" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#3D2B1F")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#C4704B")}
          >
            <PlusIcon className="w-4 h-4" />
            <span>Nuevo Producto</span>
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-6 px-5 py-4 rounded-xl flex items-center justify-between animate-fade-in"
            style={{ background: "rgba(196,112,75,0.1)", border: "1px solid rgba(196,112,75,0.25)" }}
          >
            <span className="text-sm" style={{ color: "#C4704B" }}>{error}</span>
            <button
              onClick={loadProducts}
              className="text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-70"
              style={{ color: "#C4704B" }}
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Content card */}
        <div
          className="rounded-2xl overflow-hidden animate-slide-up"
          style={{ background: "white", border: "1px solid #EDE8DF", boxShadow: "0 2px 12px rgba(61,43,31,0.06)" }}
        >
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <SpinnerIcon className="w-7 h-7" style={{ color: "#C4704B" }} />
            </div>
          ) : (
            <>
              <ProductTable
                products={products}
                onEdit={(p) => { setEditingProduct(p); setIsModalOpen(true); }}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />

              {/* Pagination */}
              {totalPages > 1 && (
                <div
                  className="flex items-center justify-between px-5 py-4"
                  style={{ borderTop: "1px solid #F5F1EA" }}
                >
                  <span className="text-xs" style={{ color: "rgba(61,43,31,0.4)" }}>
                    Página {currentPage + 1} de {totalPages}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                      disabled={currentPage === 0}
                      className="p-2 rounded-lg transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{ color: "rgba(61,43,31,0.6)" }}
                      onMouseEnter={(e) => !(e.currentTarget as HTMLButtonElement).disabled && ((e.currentTarget as HTMLButtonElement).style.background = "#EDE8DF")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "transparent")}
                    >
                      <ChevronIcon className="w-4 h-4 rotate-180" />
                    </button>
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                      disabled={currentPage === totalPages - 1}
                      className="p-2 rounded-lg transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{ color: "rgba(61,43,31,0.6)" }}
                      onMouseEnter={(e) => !(e.currentTarget as HTMLButtonElement).disabled && ((e.currentTarget as HTMLButtonElement).style.background = "#EDE8DF")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "transparent")}
                    >
                      <ChevronIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingProduct(null); }}
        onSuccess={handleModalSuccess}
        product={editingProduct}
      />
    </div>
  );
}
