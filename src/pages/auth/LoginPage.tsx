import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../api/authStore";
import { ROLES } from "../../types";

const loginSchema = z.object({
  username: z.string().min(3, "Mínimo 3 caracteres"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

type LoginForm = z.infer<typeof loginSchema>;

function BotanicalPanel() {
  return (
    <div
      className="hidden lg:flex lg:w-5/12 xl:w-2/5 flex-col justify-between p-12 relative overflow-hidden"
      style={{ background: "#2D1E13" }}
    >
      {/* Background botanical motifs */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.06 }}
      >
        <ellipse cx="320" cy="100" rx="180" ry="280" fill="#4A7C59" transform="rotate(-20 320 100)" />
        <ellipse cx="80" cy="600" rx="150" ry="240" fill="#C4704B" transform="rotate(15 80 600)" />
        <path d="M200 350 Q240 250 200 150 Q160 250 200 350Z" fill="#4A7C59" />
        <path d="M200 350 Q280 320 340 260 Q270 300 200 350Z" fill="#4A7C59" />
        <path d="M200 350 Q120 320 60 260 Q130 300 200 350Z" fill="#4A7C59" />
      </svg>

      {/* Large botanical illustration */}
      <svg
        className="absolute bottom-0 right-0 translate-x-12 translate-y-8"
        viewBox="0 0 300 400"
        fill="none"
        style={{ width: "280px", opacity: 0.12 }}
      >
        <path d="M150 400 C150 280 100 200 150 80 C200 200 200 280 150 400Z" fill="#4A7C59" />
        <path d="M150 300 C110 250 60 230 40 170 C90 200 130 240 150 300Z" fill="#4A7C59" />
        <path d="M150 300 C190 250 240 230 260 170 C210 200 170 240 150 300Z" fill="#4A7C59" />
        <path d="M150 350 C120 310 80 300 60 250 C100 270 130 310 150 350Z" fill="#4A7C59" />
        <path d="M150 350 C180 310 220 300 240 250 C200 270 170 310 150 350Z" fill="#4A7C59" />
      </svg>

      {/* Top section */}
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
          Gestión<br />
          <em style={{ color: "#C4704B", fontStyle: "italic" }}>Integral</em><br />
          de tu Tienda
        </h1>

        <p style={{ marginTop: "20px", color: "rgba(245,241,234,0.45)", fontSize: "14px", lineHeight: 1.7, maxWidth: "260px" }}>
          Administrá tu catálogo, cupones y estadísticas desde un solo lugar.
        </p>
      </div>

      {/* Bottom */}
      <div className="relative z-10" style={{ color: "rgba(245,241,234,0.25)", fontSize: "12px", letterSpacing: "0.05em" }}>
        Natura Vida S.A.C. — Sistema de Gestión
      </div>
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && user) {
      const destinations: Record<string, string> = {
        [ROLES.CLIENTE]: "/catalogo",
        [ROLES.VENDEDOR]: "/pos",
        [ROLES.ADMIN]: "/admin/productos",
      };
      navigate(destinations[user.role] || "/catalogo", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    setError(null);
    try {
      await login(data);
    } catch {
      setError("Credenciales inválidas. Verificá tu usuario y contraseña.");
    }
  };

  return (
    <div className="min-h-screen flex">
      <BotanicalPanel />

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center bg-nv-cream px-8 py-16">
        <div className="w-full max-w-[360px] animate-slide-up">

          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-2 mb-12">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-nv-terracotta">
              <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" fill="currentColor" />
            </svg>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "#3D2B1F", fontWeight: 500 }}>
              Natura Vida
            </span>
          </div>

          <div className="mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 500, color: "#3D2B1F", margin: "0 0 8px" }}>
              Bienvenido
            </h2>
            <p style={{ color: "rgba(61,43,31,0.5)", fontSize: "14px" }}>
              Ingresá a tu cuenta para continuar
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {error && (
              <div
                className="px-4 py-3 rounded-xl text-sm"
                style={{ background: "rgba(196,112,75,0.1)", border: "1px solid rgba(196,112,75,0.3)", color: "#C4704B" }}
              >
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="username"
                className="block text-xs font-semibold uppercase tracking-widest"
                style={{ color: "rgba(61,43,31,0.45)" }}
              >
                Usuario
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="tu_usuario"
                {...register("username")}
                className="w-full px-4 py-3 rounded-xl text-sm text-nv-brown placeholder-nv-brown/30 focus:outline-none transition-all duration-200"
                style={{ background: "white", border: "1.5px solid #EDE8DF" }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
                onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
              />
              {errors.username && (
                <p className="text-xs" style={{ color: "#C4704B", marginTop: "4px" }}>{errors.username.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-widest"
                style={{ color: "rgba(61,43,31,0.45)" }}
              >
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register("password")}
                className="w-full px-4 py-3 rounded-xl text-sm text-nv-brown placeholder-nv-brown/30 focus:outline-none transition-all duration-200"
                style={{ background: "white", border: "1.5px solid #EDE8DF" }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(196,112,75,0.6)")}
                onBlur={(e) => (e.target.style.borderColor = "#EDE8DF")}
              />
              {errors.password && (
                <p className="text-xs" style={{ color: "#C4704B", marginTop: "4px" }}>{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl font-medium text-sm text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#C4704B", letterSpacing: "0.04em" }}
              onMouseEnter={(e) => !isSubmitting && ((e.target as HTMLButtonElement).style.background = "#3D2B1F")}
              onMouseLeave={(e) => !isSubmitting && ((e.target as HTMLButtonElement).style.background = "#C4704B")}
            >
              {isSubmitting ? "Ingresando..." : "Ingresar"}
            </button>

            <div className="text-center pt-2">
              <p style={{ fontSize: "13px", color: "rgba(61,43,31,0.5)" }}>
                ¿No tenés cuenta?{" "}
                <Link
                  to="/register"
                  className="font-medium transition-colors duration-200"
                  style={{ color: "#C4704B", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  Registrate
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
