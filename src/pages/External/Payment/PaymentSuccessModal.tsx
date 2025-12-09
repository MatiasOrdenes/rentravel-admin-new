import { Dialog } from "@/components/Base/Headless";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useNavigate } from "react-router-dom";

type PaymentSuccessModalProps = {
    show: boolean;
    setShow: (show: boolean) => void;
    paymentResult: any;
    requestId: number;
};

function PaymentSuccessModal({ show, setShow, paymentResult, requestId }: PaymentSuccessModalProps) {
    const navigate = useNavigate();

    const handleGoToChat = () => {
        setShow(false);
        navigate(`/chat/${requestId}`);
    };

    const handleClose = () => {
        setShow(false);
        navigate("/profile/sent-requests");
    };

    if (!paymentResult) return null;

    return (
        <Dialog
            staticBackdrop
            size="md"
            open={show}
            onClose={handleClose}
        >
            <Dialog.Panel>
                <div className="p-8 text-center">
                    {/* Icono de éxito */}
                    <div className="mx-auto w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mb-4">
                        <Lucide icon="Check" className="w-10 h-10 text-success" />
                    </div>

                    {/* Título */}
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                        ¡Pago Aprobado!
                    </h2>

                    {/* Mensaje */}
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        Tu pago ha sido procesado exitosamente. Ya puedes coordinar los detalles de tu reserva con el propietario del vehículo.
                    </p>

                    {/* Detalles del pago */}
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

                    {/* Botones */}
                    <div className="flex flex-col gap-3">
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-full"
                            onClick={handleGoToChat}
                        >
                            <Lucide icon="MessageCircle" className="w-5 h-5 mr-2" />
                            Ir a Conversar con el Propietario
                        </Button>
                        <Button
                            variant="outline-secondary"
                            onClick={handleClose}
                        >
                            Volver a Mis Solicitudes
                        </Button>
                    </div>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default PaymentSuccessModal;
