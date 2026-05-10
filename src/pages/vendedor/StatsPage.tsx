function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" />
    </svg>
  );
}

export default function StatsPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-lg animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <LeafIcon className="w-14 h-14 text-nv-terracotta/70" />
            <svg
              className="absolute -top-2 -right-2 w-8 h-8 text-nv-green/60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 14l4-4 4 4 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <h1 className="font-serif text-4xl text-nv-brown mb-4">
          Estadísticas de Ventas
        </h1>
        <p className="text-nv-brown/60 text-lg mb-8 leading-relaxed">
          Visualizá el rendimiento de tus ventas, métricas clave y reportes
          detallados para tomar mejores decisiones.
        </p>

        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-nv-terracotta/10 text-nv-terracotta">
          <span className="w-2 h-2 rounded-full bg-nv-terracotta animate-pulse" />
          <span className="text-sm font-medium">Próximamente</span>
        </div>
      </div>
    </div>
  );
}
