import { useState, useEffect } from "react";
import type { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { CouponDetailResponse } from "../../types";
import { couponsApi } from "../../api/couponsApi";

const couponSchema = z.object({
  codigo: z.string().min(1, "El código es requerido"),
  descuentoPorcentaje: z.number().min(1, "Mínimo 1%").max(100, "Máximo 100%"),
  fechaVencimiento: z.string().min(1, "La fecha es requerida"),
  activo: z.boolean(),
});

type CouponFormData = z.infer<typeof couponSchema>;

interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  coupon?: CouponDetailResponse | null;
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

const fieldClass = "w-full px-4 py-2.5 rounded-xl text-sm text-nv-brown focus:outline-none transition-all duration-200";
const fieldStyle = { background: "#FDFCFA", border: "1.5px solid #EDE8DF" };

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "rgba(61,43,31,0.45)" }}>
      {children}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs" style={{ color: "#C4704B" }}>{message}</p>;
}

export function CouponModal({ isOpen, onClose, onSuccess, coupon }: CouponModalProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CouponFormData>({
    resolver: zodResolver(couponSchema),
    defaultValues: { codigo: "", descuentoPorcentaje: 10, fechaVencimiento: "", activo: true },
  });

  useEffect(() => {
    if (isOpen) {
      setSubmitError(null);
      reset(
        coupon
          ? { codigo: coupon.codigo, descuentoPorcentaje: coupon.descuentoPorcentaje, fechaVencimiento: coupon.fechaVencimiento, activo: coupon.activo }
          : { codigo: "", descuentoPorcentaje: 10, fechaVencimiento: "", activo: true }
      );
    }
  }, [isOpen, coupon, reset]);

  const onSubmit: SubmitHandler<CouponFormData> = async (data) => {
    try {
      if (coupon) {
        await couponsApi.update(coupon.id, data);
      } else {
        await couponsApi.create(data);
      }
      onSuccess();
      onClose();
    } catch (err: unknown) {
      const status = err && typeof err === "object" && "status" in err ? (err as { status: number }).status : 0;
      if (status === 409) setSubmitError("Ya existe un cupón con este código");
      else if (status === 404) setSubmitError("El cupón no fue encontrado");
      else setSubmitError(err instanceof Error ? err.message : "Error al guardar cupón");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(45,30,19,0.6)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl overflow-hidden animate-scale-in"
        style={{ background: "#F5F1EA", boxShadow: "0 24px 48px rgba(45,30,19,0.25), 0 8px 16px rgba(45,30,19,0.1)" }}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #EDE8DF" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 500, color: "#3D2B1F", margin: 0 }}>
            {coupon ? "Editar Cupón" : "Nuevo Cupón"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors duration-150"
            style={{ color: "rgba(61,43,31,0.4)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#EDE8DF"; (e.currentTarget as HTMLButtonElement).style.color = "#3D2B1F"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(61,43,31,0.4)"; }}
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          {submitError && (
            <div className="px-4 py-3 rounded-xl text-sm" style={{ background: "rgba(196,112,75,0.1)", border: "1px solid rgba(196,112,75,0.25)", color: "#C4704B" }}>
              {submitError}
            </div>
          )}

          <div>
            <FieldLabel>Código</FieldLabel>
            <input
              {...register("codigo")}
              type="text"
              className={fieldClass + " font-mono tracking-widest"}
              style={fieldStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.codigo?.message} />
          </div>

          <div>
            <FieldLabel>Descuento (%)</FieldLabel>
            <input
              {...register("descuentoPorcentaje", { valueAsNumber: true })}
              type="number"
              min="1"
              max="100"
              className={fieldClass}
              style={fieldStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.descuentoPorcentaje?.message} />
          </div>

          <div>
            <FieldLabel>Fecha de Vencimiento</FieldLabel>
            <input
              {...register("fechaVencimiento")}
              type="date"
              className={fieldClass}
              style={fieldStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.fechaVencimiento?.message} />
          </div>

          <div className="flex items-center gap-3 py-1">
            <input {...register("activo")} type="checkbox" id="cuponActivo" className="sr-only" />
            <label htmlFor="cuponActivo" className="flex items-center gap-3 cursor-pointer">
              <div className="w-9 h-5 rounded-full transition-colors duration-300 relative" style={{ background: "rgba(61,43,31,0.15)" }}>
                <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm" />
              </div>
              <span className="text-sm font-medium" style={{ color: "rgba(61,43,31,0.7)" }}>Cupón activo</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4" style={{ borderTop: "1px solid #EDE8DF" }}>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200"
            style={{ border: "1.5px solid #EDE8DF", color: "rgba(61,43,31,0.6)", background: "transparent" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#EDE8DF")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-300 disabled:opacity-50"
            style={{ background: "#C4704B", letterSpacing: "0.02em" }}
            onMouseEnter={(e) => !isSubmitting && ((e.currentTarget as HTMLButtonElement).style.background = "#3D2B1F")}
            onMouseLeave={(e) => !isSubmitting && ((e.currentTarget as HTMLButtonElement).style.background = "#C4704B")}
          >
            {isSubmitting ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}
