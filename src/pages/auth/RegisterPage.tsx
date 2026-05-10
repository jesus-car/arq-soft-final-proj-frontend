import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../api/authStore";

const USER_TYPES = [
  { label: "Cliente", value: "CLIENTE" },
  { label: "Vendedor", value: "VENDEDOR" },
  { label: "Admin", value: "ADMIN_SISTEMA" },
] as const;

const registerSchema = z.object({
  username: z.string().min(3, "Mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  confirmPassword: z.string(),
  userType: z.enum(["CLIENTE", "VENDEDOR", "ADMIN_SISTEMA"], {
    errorMap: () => ({ message: "Seleccioná un tipo" }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

const inputClass = "w-full px-4 py-3 rounded-xl text-sm text-nv-brown placeholder-nv-brown/30 focus:outline-none transition-all duration-200";
const inputStyle = { background: "white", border: "1.5px solid #EDE8DF" };

export default function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);
  const [error, setError] = useState<string | null>(null);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterForm) => {
    setError(null);
    try {
      await register({ username: data.username, password: data.password, email: data.email, userType: data.userType });
      navigate("/login", { replace: true });
    } catch {
      setError("No se pudo crear la cuenta. Intentá de nuevo.");
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "rgba(196,112,75,0.6)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "#EDE8DF";
  };

  return (
    <div className="min-h-screen flex">
      {/* Left botanical panel */}
      <div
        className="hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "#2D1E13" }}
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 700" fill="none" preserveAspectRatio="xMidYMid slice" style={{ opacity: 0.06 }}>
          <ellipse cx="320" cy="100" rx="180" ry="280" fill="#4A7C59" transform="rotate(-20 320 100)" />
          <ellipse cx="80" cy="600" rx="150" ry="240" fill="#C4704B" transform="rotate(15 80 600)" />
        </svg>
        <svg className="absolute bottom-0 right-0 translate-x-12 translate-y-8" viewBox="0 0 300 400" fill="none" style={{ width: "280px", opacity: 0.12 }}>
          <path d="M150 400 C150 280 100 200 150 80 C200 200 200 280 150 400Z" fill="#4A7C59" />
          <path d="M150 300 C110 250 60 230 40 170 C90 200 130 240 150 300Z" fill="#4A7C59" />
          <path d="M150 300 C190 250 240 230 260 170 C210 200 170 240 150 300Z" fill="#4A7C59" />
        </svg>

        <div className="relative z-10 animate-fade-in">
          <div className="flex items-center gap-2 mb-16">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" style={{ color: "#C4704B" }}>
              <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" fill="currentColor" />
            </svg>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "rgba(245,241,234,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Natura Vida
            </span>
          </div>

          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 400, color: "#F5F1EA", lineHeight: 1.15, margin: 0 }}>
            Unite a<br />
            <em style={{ color: "#C4704B", fontStyle: "italic" }}>Natura</em><br />
            Vida
          </h1>

          <p style={{ marginTop: "20px", color: "rgba(245,241,234,0.45)", fontSize: "14px", lineHeight: 1.7, maxWidth: "260px" }}>
            Creá tu cuenta y empezá a gestionar tu experiencia en la tienda.
          </p>
        </div>

        <div className="relative z-10" style={{ color: "rgba(245,241,234,0.25)", fontSize: "12px", letterSpacing: "0.05em" }}>
          Natura Vida S.A.C. — Sistema de Gestión
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center bg-nv-cream px-8 py-16">
        <div className="w-full max-w-[360px] animate-slide-up">

          <div className="lg:hidden flex items-center gap-2 mb-12">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-nv-terracotta">
              <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" fill="currentColor" />
            </svg>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "#3D2B1F", fontWeight: 500 }}>Natura Vida</span>
          </div>

          <div className="mb-8">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 500, color: "#3D2B1F", margin: "0 0 8px" }}>
              Crear cuenta
            </h2>
            <p style={{ color: "rgba(61,43,31,0.5)", fontSize: "14px" }}>Completá tus datos para registrarte</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <div className="px-4 py-3 rounded-xl text-sm" style={{ background: "rgba(196,112,75,0.1)", border: "1px solid rgba(196,112,75,0.3)", color: "#C4704B" }}>
                {error}
              </div>
            )}

            {[
              { id: "username", label: "Usuario", type: "text", placeholder: "maria_garcia", field: "username" as const, autoComplete: "username" },
              { id: "email", label: "Email", type: "email", placeholder: "tu@email.com", field: "email" as const, autoComplete: "email" },
            ].map(({ id, label, type, placeholder, field, autoComplete }) => (
              <div key={id} className="space-y-1.5">
                <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(61,43,31,0.45)" }}>
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  autoComplete={autoComplete}
                  placeholder={placeholder}
                  {...registerField(field)}
                  className={inputClass}
                  style={{ ...inputStyle }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                {errors[field] && <p className="text-xs" style={{ color: "#C4704B" }}>{errors[field]?.message}</p>}
              </div>
            ))}

            <div className="space-y-1.5">
              <label htmlFor="userType" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(61,43,31,0.45)" }}>
                Tipo de usuario
              </label>
              <select
                id="userType"
                {...registerField("userType")}
                className={inputClass + " appearance-none"}
                style={{ ...inputStyle }}
                defaultValue=""
                onFocus={handleFocus}
                onBlur={handleBlur}
              >
                <option value="" disabled>Seleccioná un tipo</option>
                {USER_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              {errors.userType && <p className="text-xs" style={{ color: "#C4704B" }}>{errors.userType.message}</p>}
            </div>

            {[
              { id: "password", label: "Contraseña", field: "password" as const, autoComplete: "new-password" },
              { id: "confirmPassword", label: "Confirmar contraseña", field: "confirmPassword" as const, autoComplete: "new-password" },
            ].map(({ id, label, field, autoComplete }) => (
              <div key={id} className="space-y-1.5">
                <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(61,43,31,0.45)" }}>
                  {label}
                </label>
                <input
                  id={id}
                  type="password"
                  autoComplete={autoComplete}
                  placeholder="••••••••"
                  {...registerField(field)}
                  className={inputClass}
                  style={{ ...inputStyle }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                {errors[field] && <p className="text-xs" style={{ color: "#C4704B" }}>{errors[field]?.message}</p>}
              </div>
            ))}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-medium text-sm text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "#C4704B", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => !isSubmitting && ((e.target as HTMLButtonElement).style.background = "#3D2B1F")}
                onMouseLeave={(e) => !isSubmitting && ((e.target as HTMLButtonElement).style.background = "#C4704B")}
              >
                {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            </div>

            <div className="text-center">
              <p style={{ fontSize: "13px", color: "rgba(61,43,31,0.5)" }}>
                ¿Ya tenés cuenta?{" "}
                <Link to="/login" className="font-medium transition-colors duration-200" style={{ color: "#C4704B", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  Ingresá
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
