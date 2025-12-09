import { Dialog } from "@/components/Base/Headless";
import Button from "@/components/Base/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { VehicleRequest } from "@/types/entities";

type PaymentProviderModalProps = {
    show: boolean;
    setShow: (show: boolean) => void;
    request: VehicleRequest | null;
};

type Provider = "mercadopago" | "webpay" | "khipu" | "flow";

function PaymentProviderModal({ show, setShow, request }: PaymentProviderModalProps) {
    const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
    const navigate = useNavigate();

    const providers = [
        {
            id: "mercadopago" as Provider,
            name: "Mercado Pago",
            description: "Paga con Mercado Pago",
            icon: "🟢"
        },
        {
            id: "webpay" as Provider,
            name: "Webpay",
            description: "Paga con Webpay (Transbank)",
            icon: "🔵"
        },
        {
            id: "khipu" as Provider,
            name: "Khipu",
            description: "Transferencia bancaria con Khipu",
            icon: "🟣"
        },
        {
            id: "flow" as Provider,
            name: "Flow",
            description: "Paga con Flow",
            icon: "🟠"
        }
    ];

    const handleContinue = () => {
        if (!selectedProvider || !request) return;
        
        // Navegar a la vista de pago con el proveedor seleccionado
        navigate(`/payment/${request.id}?provider=${selectedProvider}`);
        setShow(false);
    };

    if (!request) return null;

    return (
        <Dialog
            staticBackdrop
            size="md"
            open={show}
            onClose={() => setShow(false)}
        >
            <Dialog.Panel>
                <Dialog.Title>
                    <h2 className="text-xl font-bold">Selecciona tu método de pago</h2>
                </Dialog.Title>

                <div className="p-6">
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                        Elige el proveedor de pago que prefieras para procesar tu reserva
                    </p>

                    <div className="space-y-3">
                        {providers.map((provider) => (
                            <button
                                key={provider.id}
                                onClick={() => setSelectedProvider(provider.id)}
                                className={`w-full p-4 rounded-lg border-2 transition-all ${
                                    selectedProvider === provider.id
                                        ? "border-primary bg-primary/10"
                                        : "border-slate-200 dark:border-slate-700 hover:border-primary/50"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl">{provider.icon}</span>
                                    <div className="flex-1 text-left">
                                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                                            {provider.name}
                                        </div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">
                                            {provider.description}
                                        </div>
                                    </div>
                                    {selectedProvider === provider.id && (
                                        <div className="text-primary">
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 justify-end px-6 pb-6">
                    <Button
                        variant="outline-secondary"
                        onClick={() => setShow(false)}
                    >
                        Cancelar
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleContinue}
                        disabled={!selectedProvider}
                    >
                        Continuar al Pago
                    </Button>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default PaymentProviderModal;
