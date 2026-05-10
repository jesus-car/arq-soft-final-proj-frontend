import { useState } from "react";
import type { CouponDetailResponse } from "../../types";

interface CouponTableProps {
  coupons: CouponDetailResponse[];
  onEdit: (coupon: CouponDetailResponse) => void;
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

function TagIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01" />
    </svg>
  );
}

export function CouponTable({ coupons, onEdit, onDelete, onToggle }: CouponTableProps) {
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

  if (coupons.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4" style={{ background: "rgba(196,112,75,0.1)" }}>
          <TagIcon className="w-6 h-6" style={{ color: "#C4704B" }} />
        </div>
        <p style={{ color: "rgba(61,43,31,0.45)", fontSize: "14px" }}>No hay cupones registrados</p>
      </div>
    );
  }

  const isExpired = (fecha: string) => new Date(fecha) < new Date();

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr style={{ borderBottom: "1px solid #EDE8DF" }}>
            {["Código", "Descuento", "Vencimiento", "Estado", ""].map((h) => (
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
          {coupons.map((coupon, idx) => {
            const expired = isExpired(coupon.fechaVencimiento);
            return (
              <tr
                key={coupon.id}
                style={{
                  borderBottom: idx < coupons.length - 1 ? "1px solid #F5F1EA" : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#FDFCFA")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {/* Código */}
                <td className="py-4 px-5">
                  <span
                    className="inline-block px-2.5 py-1 rounded-lg font-mono text-sm font-medium"
                    style={{ background: "rgba(61,43,31,0.06)", color: "#3D2B1F", letterSpacing: "0.06em" }}
                  >
                    {coupon.codigo}
                  </span>
                </td>

                {/* Descuento */}
                <td className="py-4 px-5">
                  <span
                    className="inline-flex items-center gap-1 text-sm font-semibold"
                    style={{ color: "#C4704B" }}
                  >
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", lineHeight: 1 }}>
                      {coupon.descuentoPorcentaje}
                    </span>
                    <span className="text-xs font-medium" style={{ color: "rgba(196,112,75,0.7)" }}>%</span>
                  </span>
                </td>

                {/* Vencimiento */}
                <td className="py-4 px-5">
                  <span className="text-sm" style={{ color: expired ? "#C4704B" : "rgba(61,43,31,0.6)" }}>
                    {new Date(coupon.fechaVencimiento).toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" })}
                    {expired && (
                      <span className="ml-2 text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(196,112,75,0.1)", color: "#C4704B" }}>
                        vencido
                      </span>
                    )}
                  </span>
                </td>

                {/* Toggle */}
                <td className="py-4 px-5">
                  <button
                    onClick={() => handleToggle(coupon.id, !coupon.activo)}
                    disabled={togglingIds.has(coupon.id)}
                    className="relative inline-flex items-center gap-2 transition-opacity duration-200"
                    style={{ opacity: togglingIds.has(coupon.id) ? 0.5 : 1, cursor: togglingIds.has(coupon.id) ? "not-allowed" : "pointer" }}
                  >
                    <div
                      className="w-9 h-5 rounded-full relative transition-colors duration-300"
                      style={{ background: coupon.activo ? "#4A7C59" : "#D4C9BE" }}
                    >
                      <div
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"
                        style={{ left: coupon.activo ? "calc(100% - 18px)" : "2px" }}
                      />
                    </div>
                    <span className="text-xs font-medium" style={{ color: coupon.activo ? "#4A7C59" : "rgba(61,43,31,0.4)" }}>
                      {coupon.activo ? "Activo" : "Inactivo"}
                    </span>
                  </button>
                </td>

                {/* Actions */}
                <td className="py-4 px-5 text-right">
                  <div className="flex justify-end items-center gap-1">
                    <button
                      onClick={() => onEdit(coupon)}
                      className="p-2 rounded-lg transition-all duration-150"
                      style={{ color: "rgba(61,43,31,0.4)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#EDE8DF"; (e.currentTarget as HTMLButtonElement).style.color = "#3D2B1F"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(61,43,31,0.4)"; }}
                      title="Editar"
                    >
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(coupon.id)}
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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
