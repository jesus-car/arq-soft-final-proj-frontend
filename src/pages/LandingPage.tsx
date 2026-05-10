import { Link } from "react-router-dom";
import { useAuthStore } from "../api/authStore";
import { ROLES } from "../types";

const serif = "'Cormorant Garamond', Georgia, serif";
const sans = "'DM Sans', system-ui, sans-serif";

// ─── Icons ────────────────────────────────────────────────────────────────────

function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <path
        d="M16 3C10 10 8 14 8 18c0 3 2.5 5.5 4.5 6.5 1.5-3.5 4.5-5.5 6.5-8 1.5 3 4 5.5 6 8 2-1 4.5-3.5 4.5-6.5 0-4-2-8-7-13C19 5.5 16 3 16 3z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function LandingNav() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  const dashboardPath =
    user?.role === ROLES.ADMIN
      ? "/admin/productos"
      : user?.role === ROLES.VENDEDOR
      ? "/pos"
      : "/catalogo";

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 h-16"
      style={{
        background: "rgba(45,30,19,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(245,241,234,0.08)",
      }}
    >
      <div className="flex items-center gap-2">
        <LeafMark className="w-6 h-6 text-nv-terracotta" />
        <span style={{ fontFamily: serif, fontSize: "18px", fontWeight: 500, color: "#F5F1EA", letterSpacing: "0.04em" }}>
          Natura Vida
        </span>
      </div>

      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <Link
            to={dashboardPath}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-300"
            style={{ background: "#C4704B" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#3D2B1F")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#C4704B")}
          >
            Ir al sistema
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200"
              style={{ color: "rgba(245,241,234,0.7)", border: "1px solid rgba(245,241,234,0.15)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(245,241,234,0.08)"; (e.currentTarget as HTMLAnchorElement).style.color = "#F5F1EA"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,241,234,0.7)"; }}
            >
              Ingresar
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-300"
              style={{ background: "#C4704B" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#A85E3D")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#C4704B")}
            >
              Crear cuenta
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  const dashboardPath =
    user?.role === ROLES.ADMIN ? "/admin/productos"
      : user?.role === ROLES.VENDEDOR ? "/pos"
      : "/catalogo";

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#2D1E13" }}
    >
      {/* Background texture grid */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.035 }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#F5F1EA" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Large background organic shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute"
          style={{
            width: "600px", height: "600px",
            background: "radial-gradient(circle, rgba(74,124,89,0.15) 0%, transparent 70%)",
            top: "-100px", right: "-100px",
            borderRadius: "50%",
          }}
        />
        <div
          className="absolute"
          style={{
            width: "400px", height: "400px",
            background: "radial-gradient(circle, rgba(196,112,75,0.12) 0%, transparent 70%)",
            bottom: "0px", left: "10%",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Main botanical illustration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:block" style={{ right: "-40px" }}>
        <svg viewBox="0 0 520 680" fill="none" style={{ width: "480px", opacity: 0.18 }}>
          {/* Main stem */}
          <path d="M260 660 C255 520 240 420 260 160" stroke="#4A7C59" strokeWidth="3" strokeLinecap="round" />
          {/* Large leaves left */}
          <path d="M255 500 C200 460 130 450 90 390 C150 410 210 450 255 500Z" fill="#4A7C59" />
          <path d="M250 400 C180 360 110 330 80 260 C145 295 205 355 250 400Z" fill="#4A7C59" />
          <path d="M252 300 C195 265 140 225 125 155 C175 185 225 250 252 300Z" fill="#4A7C59" />
          {/* Large leaves right */}
          <path d="M265 480 C320 440 390 430 430 370 C370 390 305 435 265 480Z" fill="#4A7C59" />
          <path d="M268 370 C330 335 400 310 435 245 C375 275 315 330 268 370Z" fill="#4A7C59" />
          <path d="M265 260 C315 230 365 195 385 130 C335 158 285 215 265 260Z" fill="#4A7C59" />
          {/* Flower at top */}
          <circle cx="260" cy="135" r="18" fill="#C4704B" opacity="0.8" />
          <circle cx="260" cy="100" r="10" fill="#C4704B" opacity="0.5" />
          <circle cx="235" cy="118" r="8" fill="#C4704B" opacity="0.4" />
          <circle cx="285" cy="118" r="8" fill="#C4704B" opacity="0.4" />
          {/* Small decorative dots */}
          <circle cx="130" cy="460" r="4" fill="#4A7C59" opacity="0.6" />
          <circle cx="400" cy="400" r="5" fill="#4A7C59" opacity="0.5" />
          <circle cx="105" cy="310" r="3" fill="#C4704B" opacity="0.5" />
          <circle cx="440" cy="280" r="4" fill="#C4704B" opacity="0.4" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-24 pb-16 w-full">
        <div className="max-w-xl">

          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 animate-fade-in"
            style={{
              background: "rgba(74,124,89,0.2)",
              border: "1px solid rgba(74,124,89,0.35)",
              animationDelay: "0ms",
            }}
          >
            <LeafMark className="w-3.5 h-3.5 text-nv-sage" />
            <span style={{ fontFamily: sans, fontSize: "12px", color: "#8BAE97", letterSpacing: "0.08em", fontWeight: 500 }}>
              Natura Vida S.A.C. — Lima, Perú
            </span>
          </div>

          {/* Heading */}
          <h1
            className="animate-slide-up"
            style={{
              fontFamily: serif,
              fontSize: "clamp(3rem, 6vw, 5rem)",
              fontWeight: 400,
              color: "#F5F1EA",
              lineHeight: 1.05,
              margin: "0 0 24px",
              animationDelay: "80ms",
            }}
          >
            Lo mejor de
            <br />
            la{" "}
            <em style={{ color: "#C4704B", fontStyle: "italic" }}>naturaleza</em>
            <br />
            para tu salud
          </h1>

          {/* Description */}
          <p
            className="animate-slide-up"
            style={{
              fontFamily: sans,
              fontSize: "16px",
              color: "rgba(245,241,234,0.55)",
              lineHeight: 1.7,
              maxWidth: "420px",
              margin: "0 0 36px",
              animationDelay: "160ms",
            }}
          >
            Suplementos, tés, miel pura, aceites esenciales y productos de cuidado
            personal seleccionados con los más altos estándares naturales y orgánicos.
          </p>

          {/* CTAs */}
          <div
            className="flex items-center gap-4 animate-slide-up flex-wrap"
            style={{ animationDelay: "240ms" }}
          >
            {isAuthenticated ? (
              <Link
                to={dashboardPath}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-white transition-all duration-300"
                style={{ background: "#C4704B", fontFamily: sans, fontSize: "15px", letterSpacing: "0.02em" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#4A7C59")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#C4704B")}
              >
                Ir al sistema
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-white transition-all duration-300"
                  style={{ background: "#C4704B", fontFamily: sans, fontSize: "15px", letterSpacing: "0.02em" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#A85E3D")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#C4704B")}
                >
                  Crear cuenta gratis
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium transition-all duration-200"
                  style={{
                    fontFamily: sans,
                    fontSize: "15px",
                    color: "rgba(245,241,234,0.65)",
                    border: "1px solid rgba(245,241,234,0.2)",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#F5F1EA"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(245,241,234,0.06)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,241,234,0.65)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
                >
                  Ingresar
                </Link>
              </>
            )}
          </div>

          {/* Stats row */}
          <div
            className="flex items-center gap-8 mt-14 animate-fade-in flex-wrap"
            style={{ animationDelay: "360ms" }}
          >
            {[
              { value: "100%", label: "Natural & Orgánico" },
              { value: "5+", label: "Categorías de productos" },
              { value: "Lima", label: "Tienda física" },
            ].map((stat) => (
              <div key={stat.label}>
                <p style={{ fontFamily: serif, fontSize: "28px", fontWeight: 500, color: "#F5F1EA", margin: 0, lineHeight: 1 }}>
                  {stat.value}
                </p>
                <p style={{ fontFamily: sans, fontSize: "12px", color: "rgba(245,241,234,0.4)", margin: "4px 0 0", letterSpacing: "0.04em" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-fade-in"
        style={{ animationDelay: "600ms", color: "rgba(245,241,234,0.3)" }}
      >
        <span style={{ fontFamily: sans, fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase" }}>Descubrí más</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}

// ─── Products ─────────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    name: "Suplementos Naturales",
    desc: "Vitaminas, minerales y extractos de plantas para fortalecer tu organismo.",
    color: "#4A7C59",
    bg: "rgba(74,124,89,0.08)",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <ellipse cx="20" cy="20" rx="10" ry="15" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="11" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="20" cy="29" r="2" fill="currentColor" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Tés & Infusiones",
    desc: "Mezclas artesanales de hierbas medicinales para bienestar y relajación.",
    color: "#7A6B4E",
    bg: "rgba(122,107,78,0.08)",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M10 18 Q10 32 20 32 Q30 32 30 18 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M30 22 Q36 20 35 26 Q34 32 30 28" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="8" y1="34" x2="32" y2="34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 14 Q15 10 17 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M20 13 Q19 9 21 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M24 14 Q23 10 25 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Miel Pura",
    desc: "Miel cruda y sin procesar, directa de colmenas artesanales peruanas.",
    color: "#C4704B",
    bg: "rgba(196,112,75,0.08)",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M20 8 C14 14 10 20 12 26 C14 32 26 32 28 26 C30 20 26 14 20 8Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M20 16 C18 18 17 21 18 23 C19 25 21 25 22 23 C23 21 22 18 20 16Z" fill="currentColor" opacity="0.3" />
        <path d="M16 28 Q18 31 20 31 Q22 31 24 28" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "Aceites Esenciales",
    desc: "Extractos puros de plantas para aromaterapia y uso terapéutico.",
    color: "#5B7A8E",
    bg: "rgba(91,122,142,0.08)",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="14" y="16" width="12" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="12" width="8" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19 8 L21 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="7" r="1.5" fill="currentColor" opacity="0.6" />
        <path d="M17 22 Q18 26 20 26 Q22 26 23 22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Cuidado Personal",
    desc: "Jabones, cremas y cosméticos naturales libres de químicos agresivos.",
    color: "#8A6B7A",
    bg: "rgba(138,107,122,0.08)",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M20 6 C12 12 8 18 10 24 C12 30 28 30 30 24 C32 18 28 12 20 6Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="20" r="4" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        <path d="M20 8 L20 16" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M14 12 L17 17" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M26 12 L23 17" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
  },
];

function ProductsSection() {
  return (
    <section className="py-24 bg-nv-cream">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div style={{ height: "1px", width: "40px", background: "#C4704B", opacity: 0.5 }} />
            <span style={{ fontFamily: sans, fontSize: "11px", fontWeight: 600, color: "#C4704B", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Nuestro Catálogo
            </span>
            <div style={{ height: "1px", width: "40px", background: "#C4704B", opacity: 0.5 }} />
          </div>
          <h2
            style={{ fontFamily: serif, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#3D2B1F", margin: "0 0 16px" }}
          >
            Productos para tu bienestar
          </h2>
          <p style={{ fontFamily: sans, fontSize: "15px", color: "rgba(61,43,31,0.55)", maxWidth: "440px", margin: "0 auto", lineHeight: 1.7 }}>
            Todo lo que necesitás para una vida más saludable y consciente,
            con ingredientes 100% naturales.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className="rounded-2xl p-6 transition-all duration-300 cursor-default group"
              style={{
                background: "white",
                border: "1px solid #EDE8DF",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = product.bg;
                (e.currentTarget as HTMLDivElement).style.borderColor = `${product.color}40`;
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 32px ${product.color}20`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "white";
                (e.currentTarget as HTMLDivElement).style.borderColor = "#EDE8DF";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div style={{ color: product.color, marginBottom: "16px" }}>
                {product.icon}
              </div>
              <h3 style={{ fontFamily: serif, fontSize: "17px", fontWeight: 500, color: "#3D2B1F", margin: "0 0 8px", lineHeight: 1.3 }}>
                {product.name}
              </h3>
              <p style={{ fontFamily: sans, fontSize: "13px", color: "rgba(61,43,31,0.5)", lineHeight: 1.65, margin: 0 }}>
                {product.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "100% Certificados",
    desc: "Todos nuestros productos pasan por controles estrictos de calidad y trazabilidad.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: "Sin Químicos",
    desc: "Libres de aditivos artificiales, conservantes y elementos sintéticos dañinos.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Origen Local",
    desc: "Trabajamos con proveedores y productores locales de distintas regiones del Perú.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Entrega Rápida",
    desc: "Despacho el mismo día en Lima para pedidos realizados antes del mediodía.",
  },
];

function FeaturesSection() {
  return (
    <section className="py-24" style={{ background: "white" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: text */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div style={{ height: "1px", width: "32px", background: "#4A7C59", opacity: 0.6 }} />
              <span style={{ fontFamily: sans, fontSize: "11px", fontWeight: 600, color: "#4A7C59", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                Por qué elegirnos
              </span>
            </div>

            <h2 style={{ fontFamily: serif, fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 400, color: "#3D2B1F", margin: "0 0 20px", lineHeight: 1.2 }}>
              Naturaleza pura,{" "}
              <em style={{ color: "#4A7C59", fontStyle: "italic" }}>resultados reales</em>
            </h2>

            <p style={{ fontFamily: sans, fontSize: "15px", color: "rgba(61,43,31,0.55)", lineHeight: 1.75, margin: "0 0 32px", maxWidth: "440px" }}>
              En Natura Vida creemos que la salud comienza con lo que elegís poner en tu cuerpo.
              Por eso trabajamos solo con ingredientes que conocemos, rastreamos y respetamos.
            </p>

            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-medium transition-all duration-300"
              style={{ fontFamily: sans, fontSize: "14px", background: "#4A7C59", color: "white" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#3D2B1F")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#4A7C59")}
            >
              Ver catálogo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: features grid */}
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="p-5 rounded-2xl"
                style={{ background: "#F5F1EA", border: "1px solid #EDE8DF" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: "rgba(74,124,89,0.15)", color: "#4A7C59" }}
                >
                  {f.icon}
                </div>
                <h3 style={{ fontFamily: serif, fontSize: "16px", fontWeight: 600, color: "#3D2B1F", margin: "0 0 6px" }}>
                  {f.title}
                </h3>
                <p style={{ fontFamily: sans, fontSize: "13px", color: "rgba(61,43,31,0.5)", lineHeight: 1.65, margin: 0 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "#3D2B1F" }}
    >
      {/* Background shapes */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.07 }}>
        <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="200" r="300" fill="#4A7C59" />
          <circle cx="1000" cy="200" r="250" fill="#C4704B" />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 text-center">
        <LeafMark className="w-10 h-10 text-nv-terracotta mx-auto mb-6" />

        <h2 style={{ fontFamily: serif, fontSize: "clamp(2rem, 4vw, 3.25rem)", fontWeight: 400, color: "#F5F1EA", margin: "0 0 20px", lineHeight: 1.2 }}>
          Comenzá tu camino
          <br />
          hacia el <em style={{ color: "#C4704B", fontStyle: "italic" }}>bienestar natural</em>
        </h2>

        <p style={{ fontFamily: sans, fontSize: "15px", color: "rgba(245,241,234,0.5)", lineHeight: 1.75, margin: "0 0 36px", maxWidth: "400px", marginLeft: "auto", marginRight: "auto" }}>
          Creá tu cuenta, explorá nuestro catálogo y realizá tus pedidos con facilidad.
          Sin complicaciones.
        </p>

        {!isAuthenticated && (
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/register"
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-medium text-white transition-all duration-300"
              style={{ background: "#C4704B", fontFamily: sans, fontSize: "15px" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#A85E3D")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#C4704B")}
            >
              Crear cuenta gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="px-7 py-3.5 rounded-xl font-medium transition-all duration-200"
              style={{ fontFamily: sans, fontSize: "15px", color: "rgba(245,241,234,0.6)", border: "1px solid rgba(245,241,234,0.2)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#F5F1EA"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(245,241,234,0.08)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,241,234,0.6)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
            >
              Ya tengo cuenta
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function LandingFooter() {
  return (
    <footer
      className="py-10 px-6 sm:px-10"
      style={{ background: "#2D1E13", borderTop: "1px solid rgba(245,241,234,0.06)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <LeafMark className="w-5 h-5 text-nv-terracotta" />
          <span style={{ fontFamily: serif, fontSize: "16px", color: "rgba(245,241,234,0.7)", fontWeight: 500 }}>
            Natura Vida S.A.C.
          </span>
        </div>

        <p style={{ fontFamily: sans, fontSize: "12px", color: "rgba(245,241,234,0.3)", textAlign: "center" }}>
          Lima, Perú — Productos naturales y orgánicos
        </p>

        <div className="flex items-center gap-5">
          <Link to="/login" style={{ fontFamily: sans, fontSize: "13px", color: "rgba(245,241,234,0.4)", textDecoration: "none" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#F5F1EA")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,241,234,0.4)")}
          >
            Ingresar
          </Link>
          <Link to="/register" style={{ fontFamily: sans, fontSize: "13px", color: "rgba(245,241,234,0.4)", textDecoration: "none" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#F5F1EA")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,241,234,0.4)")}
          >
            Registrarse
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div style={{ fontFamily: sans }}>
      <LandingNav />
      <HeroSection />
      <ProductsSection />
      <FeaturesSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}
