import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../../api/authStore";
import { ROLES, type Role } from "../../types";

const navItems: Record<Role, { label: string; path: string }[]> = {
  [ROLES.CLIENTE]: [
    { label: "Catálogo", path: "/catalogo" },
    { label: "Mis Pedidos", path: "/mis-pedidos" },
  ],
  [ROLES.VENDEDOR]: [
    { label: "Punto de Venta", path: "/pos" },
    { label: "Estadísticas", path: "/estadisticas" },
  ],
  [ROLES.ADMIN]: [
    { label: "Productos", path: "/admin/productos" },
    { label: "Cupones", path: "/admin/cupones" },
  ],
};

function BotanicalMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <path
        d="M16 3C10 10 8 14 8 18c0 3 2.5 5.5 4.5 6.5 1.5-3.5 4.5-5.5 6.5-8 1.5 3 4 5.5 6 8 2-1 4.5-3.5 4.5-6.5 0-4-2-8-7-13C19 5.5 16 3 16 3z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M16 3C14 7 13 10 13 13M16 3C18 7 19 10 19 13"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LogoutIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  );
}

function MenuIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const currentNavItems = user ? navItems[user.role] : [];
  const initials = user?.nombre ? user.nombre.slice(0, 2).toUpperCase() : "?";

  return (
    <header className="bg-nv-brown sticky top-0 z-40" style={{ borderBottom: "1px solid rgba(196,112,75,0.25)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <BotanicalMark className="w-7 h-7 text-nv-terracotta transition-transform duration-300 group-hover:scale-110" />
            <span
              className="text-nv-cream tracking-wide transition-colors duration-200 group-hover:text-white"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "20px", fontWeight: 500, letterSpacing: "0.04em" }}
            >
              Natura Vida
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {currentNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-nv-terracotta text-white shadow-sm"
                      : "text-nv-cream/65 hover:text-nv-cream hover:bg-white/8"
                  }`}
                  style={!isActive ? {} : {}}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="hidden md:flex items-center gap-3">
            {user && (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-nv-cream border"
                    style={{ background: "rgba(196,112,75,0.25)", borderColor: "rgba(196,112,75,0.45)", letterSpacing: "0.05em" }}
                  >
                    {initials}
                  </div>
                  <span className="text-sm text-nv-cream/55">{user.nombre}</span>
                </div>
                <div style={{ width: "1px", height: "20px", background: "rgba(245,241,234,0.15)" }} />
                <button
                  onClick={logout}
                  className="p-1.5 rounded-lg text-nv-cream/50 hover:text-nv-cream hover:bg-white/8 transition-all duration-200"
                  title="Cerrar sesión"
                >
                  <LogoutIcon className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-nv-cream/70 hover:text-nv-cream hover:bg-white/10 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t" style={{ borderColor: "rgba(196,112,75,0.2)", background: "#2D1E13" }}>
          <div className="px-5 py-4 space-y-1">
            {currentNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-nv-terracotta text-white"
                      : "text-nv-cream/65 hover:text-nv-cream hover:bg-white/8"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {user && (
              <div className="pt-3 mt-3 flex items-center justify-between" style={{ borderTop: "1px solid rgba(245,241,234,0.1)" }}>
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-nv-cream"
                    style={{ background: "rgba(196,112,75,0.25)", border: "1px solid rgba(196,112,75,0.45)" }}
                  >
                    {initials}
                  </div>
                  <span className="text-sm text-nv-cream/55">{user.nombre}</span>
                </div>
                <button
                  onClick={() => { logout(); setIsMenuOpen(false); }}
                  className="flex items-center gap-1.5 text-sm text-nv-cream/50 hover:text-nv-terracotta transition-colors duration-200"
                >
                  <LogoutIcon className="w-4 h-4" />
                  <span>Salir</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
