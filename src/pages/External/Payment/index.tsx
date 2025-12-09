import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { getRequestById } from "@/services/vehicleRequestService";
import api from "@/utils/axios";
import type { VehicleRequest } from "@/types/entities";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import PaymentSuccessModal from "./PaymentSuccessModal";
import PaymentRejectedModal from "./PaymentRejectedModal";

type Provider = "mercadopago" | "webpay" | "khipu" | "flow";

function Payment() {
    const { requestId } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const provider = searchParams.get("provider") as Provider;

    const [request, setRequest] = useState<VehicleRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [paymentResult, setPaymentResult] = useState<any>(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showRejectedModal, setShowRejectedModal] = useState(false);

    useEffect(() => {
        const fetchRequest = async () => {
            if (!requestId) return;
            
            try {
                const data = await getRequestById(parseInt(requestId));
                setRequest(data);
            } catch (error) {
                console.error("Error al cargar la solicitud:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRequest();
    }, [requestId]);

    const formatCLP = (value: number) => {
        const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return '$' + formatted;
    };

    const calculateTotal = () => {
        if (!request?.vehicle) return 0;
        
        const startDate = new Date(request.startDate);
        const endDate = new Date(request.endDate);
        const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
        
        const basePrice = Number(request.vehicle.basePrice) || 0;
        const warranty = request.acceptWarranty ? (Number(request.vehicle.warranty) || 0) : 0;
        const subtotal = basePrice * days;
        const iva = Math.round(subtotal * 0.19);
        
        console.log('🧮 Cálculo de total:', {
            basePrice,
            warranty,
            days,
            subtotal,
            iva,
            total: subtotal + iva + warranty
        });
        
        return subtotal + iva + warranty;
    };

    const handleProcessPayment = async () => {
        if (!request) return;

        setProcessing(true);

        try {
            const total = calculateTotal();
            const response = await api.post("/payments/simulate", {
                requestId: request.id,
                provider,
                amount: total
            });

            setPaymentResult(response.data);

            // Esperar 1 segundo para simular procesamiento
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (response.data.success) {
                setShowSuccessModal(true);
            } else {
                setShowRejectedModal(true);
            }
        } catch (error: any) {
            console.error("Error al procesar pago:", error);
            setPaymentResult({
                success: false,
                message: error.response?.data?.message || "Error al procesar el pago",
                timestamp: new Date().toISOString()
            });
            setShowRejectedModal(true);
        } finally {
            setProcessing(false);
        }
    };

    const providerNames: Record<Provider, string> = {
        mercadopago: "Mercado Pago",
        webpay: "Webpay",
        khipu: "Khipu",
        flow: "Flow"
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Lucide icon="Loader" className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    if (!request || !provider) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p className="text-lg text-slate-600">Solicitud no encontrada</p>
                    <Button onClick={() => navigate("/mis-solicitudes")} className="mt-4">
                        Volver a mis solicitudes
                    </Button>
                </div>
            </div>
        );
    }

    const total = calculateTotal();

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b">
                    <h1 className="text-2xl font-bold">Procesar Pago</h1>
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => navigate("/mis-solicitudes")}
                    >
                        <Lucide icon="ArrowLeft" className="w-4 h-4 mr-1" />
                        Volver
                    </Button>
                </div>

                {/* Proveedor seleccionado */}
                <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="text-3xl">
                            {provider === "mercadopago" && "🟢"}
                            {provider === "webpay" && "🔵"}
                            {provider === "khipu" && "🟣"}
                            {provider === "flow" && "🟠"}
                        </div>
                        <div>
                            <p className="text-sm text-slate-500">Pagando con</p>
                            <p className="font-semibold text-lg">{providerNames[provider]}</p>
                        </div>
                    </div>
                </div>

                {/* Resumen de la reserva */}
                <div className="mb-6">
                    <h2 className="font-semibold text-lg mb-3">Resumen de la reserva</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">Vehículo:</span>
                            <span className="font-medium">{request.vehicle?.nombre}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">Fecha inicio:</span>
                            <span>{new Date(request.startDate).toLocaleDateString('es-CL')}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">Fecha fin:</span>
                            <span>{new Date(request.endDate).toLocaleDateString('es-CL')}</span>
                        </div>
                    </div>
                </div>

                {/* Total a pagar */}
                <div className="mb-6 p-4 bg-primary/10 rounded-lg">
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Total a pagar:</span>
                        <span className="text-2xl font-bold text-primary">{formatCLP(total)}</span>
                    </div>
                </div>

                {/* Botón de pago */}
                <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleProcessPayment}
                    disabled={processing}
                >
                    {processing ? (
                        <>
                            <Lucide icon="Loader" className="w-5 h-5 mr-2 animate-spin" />
                            Procesando...
                        </>
                    ) : (
                        <>
                            <Lucide icon="CreditCard" className="w-5 h-5 mr-2" />
                            Procesar Pago
                        </>
                    )}
                </Button>

                {/* Información de seguridad */}
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-start gap-2">
                        <Lucide icon="Shield" className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                        <p className="text-sm text-blue-800 dark:text-blue-300">
                            Tu pago está protegido. Utilizamos tecnología de encriptación de última generación.
                        </p>
                    </div>
                </div>
            </div>

            {/* Modal de éxito */}
            <PaymentSuccessModal
                show={showSuccessModal}
                setShow={setShowSuccessModal}
                paymentResult={paymentResult}
                requestId={request.id}
            />

            {/* Modal de rechazo */}
            <PaymentRejectedModal
                show={showRejectedModal}
                setShow={setShowRejectedModal}
                paymentResult={paymentResult}
                onRetry={handleProcessPayment}
            />
        </div>
    );
}

export default Payment;
