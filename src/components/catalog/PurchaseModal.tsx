import { useState } from 'react';
import type { ReactNode } from 'react';
import type { ProductResponse, PaymentRequest, PaymentResponse } from '../../types';
import { ordersApi } from '../../api/ordersApi';

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6 8 4 12 4 16c0 2.5 2 5 4 6 2-4 6-6 8-10 2 4 6 6 8 10 2-1 4-3.5 4-6 0-4-2-8-8-14C16 4 12 2 12 2z" />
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

function CheckCircleIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12l3 3 5-5" />
    </svg>
  );
}

function XCircleIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Shared field helpers
// ---------------------------------------------------------------------------

const fieldClass =
  'w-full px-3 py-2 rounded-lg text-sm text-nv-brown focus:outline-none focus:ring-2 transition-all duration-150';
const fieldStyle = {
  border: '1.5px solid rgba(61,43,31,0.2)',
  background: '#FDFCFA',
};
function FieldLabel({ children, optional }: { children: ReactNode; optional?: boolean }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(61,43,31,0.45)' }}>
      {children}
      {optional && <span className="ml-1 normal-case font-normal tracking-normal opacity-60">(opcional)</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs" style={{ color: '#C4704B' }}>{message}</p>;
}

// ---------------------------------------------------------------------------
// Step indicator
// ---------------------------------------------------------------------------

const STEPS = ['Producto', 'Entrega', 'Pago', 'Confirmación'];

function StepDots({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-2">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold transition-all duration-200"
            style={
              i === current
                ? { background: '#C4704B', color: 'white' }
                : i < current
                ? { background: 'rgba(61,43,31,0.15)', color: 'rgba(61,43,31,0.5)' }
                : { background: 'transparent', border: '1.5px solid rgba(61,43,31,0.15)', color: 'rgba(61,43,31,0.3)' }
            }
          >
            {i + 1}
          </div>
          {i < STEPS.length - 1 && (
            <div
              className="w-6 h-px transition-all duration-200"
              style={{ background: i < current ? 'rgba(61,43,31,0.2)' : 'rgba(61,43,31,0.1)' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Delivery form state
// ---------------------------------------------------------------------------

interface DeliveryData {
  direccionEntrega: string;
  distrito: string;
  referencia: string;
  codigoCupon: string;
}

interface DeliveryErrors {
  direccionEntrega?: string;
  distrito?: string;
}

function validateDelivery(data: DeliveryData): DeliveryErrors {
  const errors: DeliveryErrors = {};
  if (!data.direccionEntrega.trim()) errors.direccionEntrega = 'La dirección es requerida';
  if (!data.distrito.trim()) errors.distrito = 'El distrito es requerido';
  return errors;
}

// ---------------------------------------------------------------------------
// Payment form state
// ---------------------------------------------------------------------------

type MetodoPago = 'EFECTIVO' | 'TARJETA_CREDITO' | 'TARJETA_DEBITO' | 'TRANSFERENCIA';
type TipoComprobante = 'BOLETA' | 'FACTURA';

interface PaymentFormData {
  metodoPago: MetodoPago;
  cardNumber: string;
  holder: string;
  expiry: string;
  cvv: string;
  tipoComprobante: TipoComprobante;
  rucEmpresa: string;
}

interface PaymentFormErrors {
  cardNumber?: string;
  holder?: string;
  expiry?: string;
  cvv?: string;
  rucEmpresa?: string;
}

function validatePayment(data: PaymentFormData): PaymentFormErrors {
  const errors: PaymentFormErrors = {};
  const needsCard = data.metodoPago === 'TARJETA_CREDITO' || data.metodoPago === 'TARJETA_DEBITO';
  if (needsCard) {
    if (!/^\d{16}$/.test(data.cardNumber.replace(/\s/g, ''))) {
      errors.cardNumber = 'Debe tener 16 dígitos';
    }
    if (!data.holder.trim()) errors.holder = 'El titular es requerido';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.expiry)) errors.expiry = 'Formato MM/AA';
    if (!/^\d{3}$/.test(data.cvv)) errors.cvv = 'Debe tener 3 dígitos';
  }
  if (data.tipoComprobante === 'FACTURA' && !data.rucEmpresa.trim()) {
    errors.rucEmpresa = 'El RUC es requerido para factura';
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface PurchaseModalProps {
  product: ProductResponse | null;
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function PurchaseModal({ product, onClose }: PurchaseModalProps) {
  const [step, setStep] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Delivery
  const [delivery, setDelivery] = useState<DeliveryData>({
    direccionEntrega: '',
    distrito: '',
    referencia: '',
    codigoCupon: '',
  });
  const [deliveryErrors, setDeliveryErrors] = useState<DeliveryErrors>({});

  // Payment
  const [payment, setPayment] = useState<PaymentFormData>({
    metodoPago: 'EFECTIVO',
    cardNumber: '',
    holder: '',
    expiry: '',
    cvv: '',
    tipoComprobante: 'BOLETA',
    rucEmpresa: '',
  });
  const [paymentErrors, setPaymentErrors] = useState<PaymentFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Result
  const [paymentResult, setPaymentResult] = useState<PaymentResponse | null>(null);

  if (!product) return null;

  const needsCard = payment.metodoPago === 'TARJETA_CREDITO' || payment.metodoPago === 'TARJETA_DEBITO';

  // -----------------------------------------------------------------------
  // Handlers
  // -----------------------------------------------------------------------

  function handleDeliveryChange(field: keyof DeliveryData, value: string) {
    setDelivery((prev) => ({ ...prev, [field]: value }));
    if (deliveryErrors[field as keyof DeliveryErrors]) {
      setDeliveryErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handlePaymentChange(field: keyof PaymentFormData, value: string) {
    setPayment((prev) => ({ ...prev, [field]: value }));
    if (paymentErrors[field as keyof PaymentFormErrors]) {
      setPaymentErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function goToStep2() {
    setStep(1);
  }

  function goToStep3() {
    const errors = validateDelivery(delivery);
    if (Object.keys(errors).length > 0) {
      setDeliveryErrors(errors);
      return;
    }
    setStep(2);
  }

  async function handleConfirm() {
    const errors = validatePayment(payment);
    if (Object.keys(errors).length > 0) {
      setPaymentErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      // Step 1: create order
      const order = await ordersApi.createOrder({
        items: [{ productoId: product.id, cantidad: quantity }],
        direccionEntrega: delivery.direccionEntrega.trim(),
        distrito: delivery.distrito.trim(),
        ...(delivery.referencia.trim() ? { referencia: delivery.referencia.trim() } : {}),
        ...(delivery.codigoCupon.trim() ? { codigoCupon: delivery.codigoCupon.trim() } : {}),
      });

      // Step 2: process payment
      const isPlaceholderCard = !needsCard;
      const paymentRequest: PaymentRequest = {
        metodoPago: payment.metodoPago,
        cardNumber: isPlaceholderCard ? '0000000000000000' : payment.cardNumber.replace(/\s/g, ''),
        holder: isPlaceholderCard ? 'N/A' : payment.holder.trim(),
        cvv: isPlaceholderCard ? '000' : payment.cvv,
        expiry: isPlaceholderCard ? '01/30' : payment.expiry,
        tipoComprobante: payment.tipoComprobante,
        ...(payment.tipoComprobante === 'FACTURA' && payment.rucEmpresa.trim()
          ? { rucEmpresa: payment.rucEmpresa.trim() }
          : {}),
      };

      const result = await ordersApi.processPayment(order.id, paymentRequest);
      setPaymentResult(result);
      setStep(3);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Error al procesar el pedido');
    } finally {
      setSubmitting(false);
    }
  }

  function handleRetryPayment() {
    setPaymentResult(null);
    setStep(2);
  }

  function handleClose() {
    // reset state before closing
    setStep(0);
    setQuantity(1);
    setDelivery({ direccionEntrega: '', distrito: '', referencia: '', codigoCupon: '' });
    setDeliveryErrors({});
    setPayment({ metodoPago: 'EFECTIVO', cardNumber: '', holder: '', expiry: '', cvv: '', tipoComprobante: 'BOLETA', rucEmpresa: '' });
    setPaymentErrors({});
    setSubmitError(null);
    setPaymentResult(null);
    onClose();
  }

  // -----------------------------------------------------------------------
  // Render helpers
  // -----------------------------------------------------------------------

  const btnPrimary =
    'px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  const btnSecondary =
    'px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200';

  // -----------------------------------------------------------------------
  // Step renders
  // -----------------------------------------------------------------------

  function renderStep1() {
    return (
      <>
        <div className="space-y-4">
          <div className="rounded-xl p-4" style={{ background: '#F5F1EA' }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'rgba(61,43,31,0.45)' }}>
              {product.categoria}
            </p>
            <h3 className="font-serif text-nv-brown font-semibold text-lg mb-1">{product.nombre}</h3>
            <p className="text-sm text-nv-brown/60 leading-relaxed mb-3">{product.descripcion}</p>
            <div className="flex items-center justify-between">
              <span className="text-nv-green font-bold text-xl">S/ {product.precio.toFixed(2)}</span>
              <span className="text-xs text-nv-brown/40">Stock: {product.stock}</span>
            </div>
          </div>

          <div>
            <FieldLabel>Cantidad</FieldLabel>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-nv-brown font-bold transition-colors duration-150"
                style={{ border: '1.5px solid rgba(61,43,31,0.2)', background: '#FDFCFA' }}
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                min={1}
                max={product.stock}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  if (!isNaN(v)) setQuantity(Math.min(product.stock, Math.max(1, v)));
                }}
                className={`${fieldClass} text-center w-20`}
                style={fieldStyle}
              />
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-nv-brown font-bold transition-colors duration-150"
                style={{ border: '1.5px solid rgba(61,43,31,0.2)', background: '#FDFCFA' }}
              >
                +
              </button>
            </div>
            <p className="mt-2 text-sm text-nv-brown/60">
              Total estimado: <span className="font-semibold text-nv-green">S/ {(product.precio * quantity).toFixed(2)}</span>
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className={btnSecondary}
            style={{ border: '1.5px solid #EDE8DF', color: 'rgba(61,43,31,0.6)' }}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={goToStep2}
            className={btnPrimary}
            style={{ background: '#C4704B' }}
          >
            Continuar →
          </button>
        </div>
      </>
    );
  }

  function renderStep2() {
    return (
      <>
        <div className="space-y-4">
          <div>
            <FieldLabel>Dirección de entrega</FieldLabel>
            <input
              type="text"
              className={fieldClass}
              style={{ ...fieldStyle, ...(deliveryErrors.direccionEntrega ? { borderColor: '#C4704B' } : {}) }}
              placeholder="Av. Ejemplo 123, Lima"
              value={delivery.direccionEntrega}
              onChange={(e) => handleDeliveryChange('direccionEntrega', e.target.value)}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
              onBlur={(e) => (e.target.style.borderColor = deliveryErrors.direccionEntrega ? '#C4704B' : 'rgba(61,43,31,0.2)')}
            />
            <FieldError message={deliveryErrors.direccionEntrega} />
          </div>

          <div>
            <FieldLabel>Distrito</FieldLabel>
            <input
              type="text"
              className={fieldClass}
              style={{ ...fieldStyle, ...(deliveryErrors.distrito ? { borderColor: '#C4704B' } : {}) }}
              placeholder="Miraflores"
              value={delivery.distrito}
              onChange={(e) => handleDeliveryChange('distrito', e.target.value)}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
              onBlur={(e) => (e.target.style.borderColor = deliveryErrors.distrito ? '#C4704B' : 'rgba(61,43,31,0.2)')}
            />
            <FieldError message={deliveryErrors.distrito} />
          </div>

          <div>
            <FieldLabel optional>Referencia</FieldLabel>
            <input
              type="text"
              className={fieldClass}
              style={fieldStyle}
              placeholder="Frente al parque"
              value={delivery.referencia}
              onChange={(e) => handleDeliveryChange('referencia', e.target.value)}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.2)')}
            />
          </div>

          <div>
            <FieldLabel optional>Código de cupón</FieldLabel>
            <input
              type="text"
              className={`${fieldClass} font-mono tracking-widest`}
              style={fieldStyle}
              placeholder="NATURA10"
              value={delivery.codigoCupon}
              onChange={(e) => handleDeliveryChange('codigoCupon', e.target.value.toUpperCase())}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.2)')}
            />
          </div>
        </div>

        <div className="flex justify-between gap-3 pt-2">
          <button type="button" onClick={() => setStep(0)} className={btnSecondary} style={{ border: '1.5px solid #EDE8DF', color: 'rgba(61,43,31,0.6)' }}>
            ← Atrás
          </button>
          <button type="button" onClick={goToStep3} className={btnPrimary} style={{ background: '#C4704B' }}>
            Continuar →
          </button>
        </div>
      </>
    );
  }

  function renderStep3() {
    return (
      <>
        <div className="space-y-4">
          {submitError && (
            <div className="px-4 py-3 rounded-xl text-sm" style={{ background: 'rgba(196,112,75,0.1)', border: '1px solid rgba(196,112,75,0.25)', color: '#C4704B' }}>
              {submitError}
            </div>
          )}

          {/* Método de pago */}
          <div>
            <FieldLabel>Método de pago</FieldLabel>
            <select
              className={fieldClass}
              style={fieldStyle}
              value={payment.metodoPago}
              onChange={(e) => handlePaymentChange('metodoPago', e.target.value)}
            >
              <option value="EFECTIVO">Efectivo</option>
              <option value="TARJETA_CREDITO">Tarjeta de crédito</option>
              <option value="TARJETA_DEBITO">Tarjeta de débito</option>
              <option value="TRANSFERENCIA">Transferencia bancaria</option>
            </select>
          </div>

          {/* Card fields (conditional) */}
          {needsCard && (
            <>
              <div>
                <FieldLabel>Número de tarjeta</FieldLabel>
                <input
                  type="text"
                  className={`${fieldClass} font-mono tracking-wider`}
                  style={{ ...fieldStyle, ...(paymentErrors.cardNumber ? { borderColor: '#C4704B' } : {}) }}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  value={payment.cardNumber}
                  onChange={(e) => {
                    // format with spaces every 4 digits for display
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
                    handlePaymentChange('cardNumber', formatted);
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
                  onBlur={(e) => (e.target.style.borderColor = paymentErrors.cardNumber ? '#C4704B' : 'rgba(61,43,31,0.2)')}
                />
                <FieldError message={paymentErrors.cardNumber} />
              </div>

              <div>
                <FieldLabel>Titular</FieldLabel>
                <input
                  type="text"
                  className={fieldClass}
                  style={{ ...fieldStyle, ...(paymentErrors.holder ? { borderColor: '#C4704B' } : {}) }}
                  placeholder="JUAN GARCIA"
                  value={payment.holder}
                  onChange={(e) => handlePaymentChange('holder', e.target.value.toUpperCase())}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
                  onBlur={(e) => (e.target.style.borderColor = paymentErrors.holder ? '#C4704B' : 'rgba(61,43,31,0.2)')}
                />
                <FieldError message={paymentErrors.holder} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Vencimiento</FieldLabel>
                  <input
                    type="text"
                    className={fieldClass}
                    style={{ ...fieldStyle, ...(paymentErrors.expiry ? { borderColor: '#C4704B' } : {}) }}
                    placeholder="MM/AA"
                    maxLength={5}
                    value={payment.expiry}
                    onChange={(e) => {
                      let v = e.target.value.replace(/\D/g, '').slice(0, 4);
                      if (v.length > 2) v = `${v.slice(0, 2)}/${v.slice(2)}`;
                      handlePaymentChange('expiry', v);
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
                    onBlur={(e) => (e.target.style.borderColor = paymentErrors.expiry ? '#C4704B' : 'rgba(61,43,31,0.2)')}
                  />
                  <FieldError message={paymentErrors.expiry} />
                </div>
                <div>
                  <FieldLabel>CVV</FieldLabel>
                  <input
                    type="text"
                    className={`${fieldClass} font-mono tracking-widest`}
                    style={{ ...fieldStyle, ...(paymentErrors.cvv ? { borderColor: '#C4704B' } : {}) }}
                    placeholder="123"
                    maxLength={3}
                    value={payment.cvv}
                    onChange={(e) => handlePaymentChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 3))}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
                    onBlur={(e) => (e.target.style.borderColor = paymentErrors.cvv ? '#C4704B' : 'rgba(61,43,31,0.2)')}
                  />
                  <FieldError message={paymentErrors.cvv} />
                </div>
              </div>
            </>
          )}

          {/* Tipo comprobante */}
          <div>
            <FieldLabel>Tipo de comprobante</FieldLabel>
            <div className="flex gap-4">
              {(['BOLETA', 'FACTURA'] as TipoComprobante[]).map((tipo) => (
                <label key={tipo} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tipoComprobante"
                    value={tipo}
                    checked={payment.tipoComprobante === tipo}
                    onChange={() => handlePaymentChange('tipoComprobante', tipo)}
                    className="accent-nv-terracotta"
                  />
                  <span className="text-sm text-nv-brown">
                    {tipo === 'BOLETA' ? 'Boleta' : 'Factura'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {payment.tipoComprobante === 'FACTURA' && (
            <div>
              <FieldLabel>RUC de empresa</FieldLabel>
              <input
                type="text"
                className={`${fieldClass} font-mono`}
                style={{ ...fieldStyle, ...(paymentErrors.rucEmpresa ? { borderColor: '#C4704B' } : {}) }}
                placeholder="20123456789"
                value={payment.rucEmpresa}
                onChange={(e) => handlePaymentChange('rucEmpresa', e.target.value.replace(/\D/g, '').slice(0, 11))}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(61,43,31,0.4)')}
                onBlur={(e) => (e.target.style.borderColor = paymentErrors.rucEmpresa ? '#C4704B' : 'rgba(61,43,31,0.2)')}
              />
              <FieldError message={paymentErrors.rucEmpresa} />
            </div>
          )}
        </div>

        <div className="flex justify-between gap-3 pt-2">
          <button type="button" onClick={() => setStep(1)} className={btnSecondary} style={{ border: '1.5px solid #EDE8DF', color: 'rgba(61,43,31,0.6)' }} disabled={submitting}>
            ← Atrás
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={submitting}
            className={btnPrimary}
            style={{ background: '#C4704B' }}
          >
            {submitting ? 'Procesando...' : 'Confirmar Compra'}
          </button>
        </div>
      </>
    );
  }

  function renderStep4() {
    const approved = paymentResult?.estado === 'APROBADO';

    if (approved) {
      return (
        <div className="text-center space-y-5 py-4">
          <CheckCircleIcon className="w-16 h-16 mx-auto text-nv-green" />
          <div>
            <h3 className="font-serif text-nv-brown text-2xl font-semibold mb-1">¡Pedido confirmado!</h3>
            <p className="text-nv-brown/60 text-sm">Tu compra fue procesada exitosamente.</p>
          </div>
          <div className="rounded-xl p-4 text-left space-y-2" style={{ background: '#F5F1EA' }}>
            {paymentResult?.codigoConfirmacion && (
              <div className="flex justify-between text-sm">
                <span className="text-nv-brown/50">Código de confirmación</span>
                <span className="font-mono font-semibold text-nv-brown">{paymentResult.codigoConfirmacion}</span>
              </div>
            )}
            {paymentResult?.numeroOperacion && (
              <div className="flex justify-between text-sm">
                <span className="text-nv-brown/50">Número de operación</span>
                <span className="font-mono font-semibold text-nv-brown">{paymentResult.numeroOperacion}</span>
              </div>
            )}
            {paymentResult?.order && (
              <div className="flex justify-between text-sm border-t pt-2 mt-2" style={{ borderColor: 'rgba(61,43,31,0.1)' }}>
                <span className="text-nv-brown/50">Total pagado</span>
                <span className="font-bold text-nv-green">S/ {paymentResult.order.total.toFixed(2)}</span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className={`${btnPrimary} w-full`}
            style={{ background: '#C4704B' }}
          >
            Cerrar
          </button>
        </div>
      );
    }

    return (
      <div className="text-center space-y-5 py-4">
        <XCircleIcon className="w-16 h-16 mx-auto" style={{ color: '#C4704B' }} />
        <div>
          <h3 className="font-serif text-nv-brown text-2xl font-semibold mb-1">Pago rechazado</h3>
          <p className="text-nv-brown/60 text-sm">No pudimos procesar tu pago. Revisá los datos e intentá de nuevo.</p>
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleRetryPayment}
            className={`${btnPrimary} w-full`}
            style={{ background: '#C4704B' }}
          >
            Intentá de nuevo
          </button>
          <button
            type="button"
            onClick={handleClose}
            className={`${btnSecondary} w-full`}
            style={{ border: '1.5px solid #EDE8DF', color: 'rgba(61,43,31,0.6)' }}
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  // -----------------------------------------------------------------------
  // Final render
  // -----------------------------------------------------------------------

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(45,30,19,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden relative"
        style={{
          background: '#F5F1EA',
          boxShadow: '0 24px 48px rgba(45,30,19,0.25), 0 8px 16px rgba(45,30,19,0.1)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Botanical decoration top-right */}
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none" aria-hidden="true">
          <LeafIcon className="w-24 h-24 text-nv-green -rotate-12 translate-x-4 -translate-y-4" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid #EDE8DF' }}>
          <div className="space-y-1">
            <StepDots current={step} />
            <p className="text-sm font-medium text-nv-brown mt-1">{STEPS[step]}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg transition-colors duration-150"
            style={{ color: 'rgba(61,43,31,0.4)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#EDE8DF'; (e.currentTarget as HTMLButtonElement).style.color = '#3D2B1F'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(61,43,31,0.4)'; }}
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {step === 0 && renderStep1()}
          {step === 1 && renderStep2()}
          {step === 2 && renderStep3()}
          {step === 3 && renderStep4()}
        </div>
      </div>
    </div>
  );
}

