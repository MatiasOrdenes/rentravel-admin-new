import { Dialog } from "@/components/Base/Headless";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";

type PaymentRejectedModalProps = {
    show: boolean;
    setShow: (show: boolean) => void;
    paymentResult: any;
    onRetry: () => void;
};

function PaymentRejectedModal({ show, setShow, paymentResult, onRetry }: PaymentRejectedModalProps) {
    if (!paymentResult) return null;

    return (
        <Dialog
            staticBackdrop
            size="md"
            open={show}
            onClose={() => setShow(false)}
        >
            <Dialog.Panel>
                <div className="p-8 text-center">
                    {/* Icono de error */}
                    <div className="mx-auto w-16 h-16 bg-danger/20 rounded-full flex items-center justify-center mb-4">
                        <Lucide icon="X" className="w-10 h-10 text-danger" />
                    </div>

                    {/* Título */}
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                        Pago Rechazado
                    </h2>

                    {/* Mensaje */}
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        {paymentResult.message || "Tu pago no pudo ser procesado. Por favor, verifica tus datos e intenta nuevamente."}
                    </p>

                    {/* Detalles del intento */}
                    {paymentResult.transactionId && (
                        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-6">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-600 dark:text-slate-400">ID de Transacción:</span>
                                    <span className="font-mono font-semibold">{paymentResult.transactionId}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600 dark:text-slate-400">Fecha:</span>
                                    <span>{new Date(paymentResult.timestamp).toLocaleString('es-CL')}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Información adicional */}
                    <div className="mb-6 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <div className="flex items-start gap-2 text-left">
                            <Lucide icon="Info" className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-orange-800 dark:text-orange-300">
                                <p className="font-semibold mb-1">Posibles razones:</p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>Fondos insuficientes</li>
                                    <li>Datos de pago incorrectos</li>
                                    <li>Límite de transacción excedido</li>
                                    <li>Problemas con el procesador de pagos</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="flex flex-col gap-3">
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-full"
                            onClick={() => {
                                setShow(false);
                                onRetry();
                            }}
                        >
                            <Lucide icon="RefreshCw" className="w-5 h-5 mr-2" />
                            Intentar Nuevamente
                        </Button>
                        <Button
                            variant="outline-secondary"
                            onClick={() => setShow(false)}
                        >
                            Cerrar
                        </Button>
                    </div>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default PaymentRejectedModal;
