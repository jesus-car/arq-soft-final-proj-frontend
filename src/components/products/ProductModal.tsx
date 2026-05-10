import { useState, useEffect } from "react";
import type { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ProductDetailResponse } from "../../types";
import { productsApi } from "../../api/productsApi";

const productSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  descripcion: z.string().min(1, "La descripción es requerida"),
  precio: z.number().min(0.01, "El precio debe ser mayor a 0"),
  stock: z.number().int().min(0, "El stock no puede ser negativo"),
  categoria: z.string().min(1, "La categoría es requerida"),
  activo: z.boolean(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  product?: ProductDetailResponse | null;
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

export function ProductModal({ isOpen, onClose, onSuccess, product }: ProductModalProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: { nombre: "", descripcion: "", precio: 0, stock: 0, categoria: "", activo: true },
  });

  useEffect(() => {
    if (isOpen) {
      setSubmitError(null);
      reset(
        product
          ? { nombre: product.nombre, descripcion: product.descripcion, precio: product.precio, stock: product.stock, categoria: product.categoria, activo: product.activo }
          : { nombre: "", descripcion: "", precio: 0, stock: 0, categoria: "", activo: true }
      );
    }
  }, [isOpen, product, reset]);

  const onSubmit: SubmitHandler<ProductFormData> = async (data) => {
    try {
      if (product) {
        await productsApi.update(product.id, data);
      } else {
        await productsApi.create(data);
      }
      onSuccess();
      onClose();
    } catch (err: unknown) {
      const status = err && typeof err === "object" && "status" in err ? (err as { status: number }).status : 0;
      if (status === 409) setSubmitError("Ya existe un producto con ese nombre");
      else if (status === 404) setSubmitError("El producto no fue encontrado");
      else setSubmitError(err instanceof Error ? err.message : "Error al guardar producto");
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
            {product ? "Editar Producto" : "Nuevo Producto"}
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
        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {submitError && (
            <div className="px-4 py-3 rounded-xl text-sm" style={{ background: "rgba(196,112,75,0.1)", border: "1px solid rgba(196,112,75,0.25)", color: "#C4704B" }}>
              {submitError}
            </div>
          )}

          <div>
            <FieldLabel>Nombre</FieldLabel>
            <input
              {...register("nombre")}
              type="text"
              className={fieldClass}
              style={fieldStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.nombre?.message} />
          </div>

          <div>
            <FieldLabel>Descripción</FieldLabel>
            <textarea
              {...register("descripcion")}
              rows={3}
              className={fieldClass}
              style={{ ...fieldStyle, resize: "none" }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.descripcion?.message} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel>Precio (S/)</FieldLabel>
              <input
                {...register("precio", { valueAsNumber: true })}
                type="number"
                min="0"
                step="0.01"
                className={fieldClass}
                style={fieldStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
                onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
              />
              <FieldError message={errors.precio?.message} />
            </div>
            <div>
              <FieldLabel>Stock</FieldLabel>
              <input
                {...register("stock", { valueAsNumber: true })}
                type="number"
                min="0"
                className={fieldClass}
                style={fieldStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
                onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
              />
              <FieldError message={errors.stock?.message} />
            </div>
          </div>

          <div>
            <FieldLabel>Categoría</FieldLabel>
            <input
              {...register("categoria")}
              type="text"
              className={fieldClass}
              style={fieldStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
            />
            <FieldError message={errors.categoria?.message} />
          </div>

          <div className="flex items-center gap-3 py-1">
            <div className="relative">
              <input
                {...register("activo")}
                type="checkbox"
                id="productoActivo"
                className="sr-only peer"
              />
              <label
                htmlFor="productoActivo"
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className="w-9 h-5 rounded-full transition-colors duration-300 relative" style={{ background: "rgba(61,43,31,0.15)" }}>
                  <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 peer-checked:left-[18px]" />
                </div>
                <span className="text-sm font-medium" style={{ color: "rgba(61,43,31,0.7)" }}>Producto activo</span>
              </label>
            </div>
          </div>
        </form>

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
            type="submit"
            form=""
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
