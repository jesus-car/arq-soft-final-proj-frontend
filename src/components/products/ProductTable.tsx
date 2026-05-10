import { useState } from "react";
import type { ProductDetailResponse } from "../../types";

interface ProductTableProps {
  products: ProductDetailResponse[];
  onEdit: (product: ProductDetailResponse) => void;
  onDelete: (id: number) => void;
  onToggle: (id: number, activo: boolean) => void;
}

function EditIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  );
}

export function ProductTable({ products, onEdit, onDelete, onToggle }: ProductTableProps) {
  const [togglingIds, setTogglingIds] = useState<Set<number>>(new Set());

  const handleToggle = (id: number, activo: boolean) => {
    if (togglingIds.has(id)) return;
    setTogglingIds((prev) => new Set(prev).add(id));
    onToggle(id, activo);
    setTimeout(() => {
      setTogglingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 400);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4" style={{ background: "rgba(74,124,89,0.1)" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" style={{ color: "#4A7C59" }}>
            <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p style={{ color: "rgba(61,43,31,0.45)", fontSize: "14px" }}>No hay productos registrados</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr style={{ borderBottom: "1px solid #EDE8DF" }}>
            {["Producto", "Categoría", "Precio", "Stock", "Estado", ""].map((h) => (
              <th
                key={h}
                className={`py-3.5 px-5 text-left ${h === "" ? "text-right" : ""}`}
                style={{ fontSize: "11px", fontWeight: 600, color: "rgba(61,43,31,0.4)", textTransform: "uppercase", letterSpacing: "0.08em" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product, idx) => (
            <tr
              key={product.id}
              style={{
                borderBottom: idx < products.length - 1 ? "1px solid #F5F1EA" : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#FDFCFA")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {/* Nombre */}
              <td className="py-4 px-5">
                <div>
                  <p className="font-medium text-sm" style={{ color: "#3D2B1F" }}>{product.nombre}</p>
                  <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "rgba(61,43,31,0.4)", maxWidth: "200px" }}>
                    {product.descripcion}
                  </p>
                </div>
              </td>

              {/* Categoría */}
              <td className="py-4 px-5">
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{ background: "rgba(74,124,89,0.1)", color: "#3D6B4E" }}
                >
                  {product.categoria}
                </span>
              </td>

              {/* Precio */}
              <td className="py-4 px-5">
                <span className="text-sm font-medium" style={{ color: "#3D2B1F" }}>
                  S/ {product.precio.toFixed(2)}
                </span>
              </td>

              {/* Stock */}
              <td className="py-4 px-5">
                <span
                  className="text-sm font-medium"
                  style={{ color: product.stock <= 5 ? "#C4704B" : "rgba(61,43,31,0.7)" }}
                >
                  {product.stock}
                  {product.stock <= 5 && product.stock > 0 && (
                    <span className="ml-1.5 text-xs" style={{ color: "#C4704B", opacity: 0.75 }}>bajo</span>
                  )}
                  {product.stock === 0 && (
                    <span className="ml-1.5 text-xs" style={{ color: "#C4704B", opacity: 0.75 }}>agotado</span>
                  )}
                </span>
              </td>

              {/* Toggle */}
              <td className="py-4 px-5">
                <button
                  onClick={() => handleToggle(product.id, !product.activo)}
                  disabled={togglingIds.has(product.id)}
                  className="relative inline-flex items-center gap-2 transition-opacity duration-200"
                  style={{ opacity: togglingIds.has(product.id) ? 0.5 : 1, cursor: togglingIds.has(product.id) ? "not-allowed" : "pointer" }}
                >
                  <div
                    className="w-9 h-5 rounded-full transition-colors duration-300 relative"
                    style={{ background: product.activo ? "#4A7C59" : "#D4C9BE" }}
                  >
                    <div
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"
                      style={{ left: product.activo ? "calc(100% - 18px)" : "2px" }}
                    />
                  </div>
                  <span className="text-xs font-medium" style={{ color: product.activo ? "#4A7C59" : "rgba(61,43,31,0.4)" }}>
                    {product.activo ? "Activo" : "Inactivo"}
                  </span>
                </button>
              </td>

              {/* Actions */}
              <td className="py-4 px-5 text-right">
                <div className="flex justify-end items-center gap-1">
                  <button
                    onClick={() => onEdit(product)}
                    className="p-2 rounded-lg transition-all duration-150"
                    style={{ color: "rgba(61,43,31,0.4)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#EDE8DF"; (e.currentTarget as HTMLButtonElement).style.color = "#3D2B1F"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(61,43,31,0.4)"; }}
                    title="Editar"
                  >
                    <EditIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="p-2 rounded-lg transition-all duration-150"
                    style={{ color: "rgba(196,112,75,0.5)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(196,112,75,0.1)"; (e.currentTarget as HTMLButtonElement).style.color = "#C4704B"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(196,112,75,0.5)"; }}
                    title="Eliminar"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
