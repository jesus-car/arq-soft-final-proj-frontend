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

export default function PosPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-lg animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <LeafIcon className="w-16 h-16 text-nv-green" />
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-nv-terracotta/20 border-2 border-nv-terracotta/40" />
          </div>
        </div>

        <h1 className="font-serif text-4xl text-nv-brown mb-4">Punto de Venta</h1>
        <p className="text-nv-brown/60 text-lg mb-8 leading-relaxed">
          Gestioná tus ventas de forma rápida y eficiente. Registrá pedidos,
          aplicá descuentos y emití comprobantes.
        </p>

        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-nv-green/10 text-nv-green">
          <span className="w-2 h-2 rounded-full bg-nv-green animate-pulse" />
          <span className="text-sm font-medium">Próximamente</span>
        </div>
      </div>
    </div>
  );
}
