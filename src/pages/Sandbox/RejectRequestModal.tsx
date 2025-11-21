import Button from "@/components/Base/Button";
import { Dialog } from "@/components/Base/Headless";
import { FormCheck } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { useState } from "react";

type RejectRequestModalProps = {
    show: boolean;
    setShow: (newState: boolean) => void;
}

function RejectRequestModal({ show, setShow }: RejectRequestModalProps) {
    const [selectedReasons, setSelectedReasons] = useState<number[]>([]);

    const reasons = [
        "Fechas no disponibles",
        "Vehículo en mantenimiento",
        "Documentación incompleta",
        "Requisitos de garantía no cumplidos",
        "Perfil del usuario no verificado",
        "Historial de reservas negativo",
        "No cumple con edad mínima requerida",
        "Otras razones (se requiere explicación adicional)"
    ];

    const handleReasonToggle = (index: number) => {
        if (selectedReasons.includes(index)) {
            setSelectedReasons(selectedReasons.filter(i => i !== index));
        } else {
            setSelectedReasons([...selectedReasons, index]);
        }
    };

    const handleSubmit = () => {
        console.log("Razones seleccionadas:", selectedReasons.map(i => reasons[i]));
        setSelectedReasons([]);
        setShow(false);
    };

    return (
        <Dialog
            open={show}
            onClose={() => {
                setSelectedReasons([]);
                setShow(false);
            }}
            size="md"
        >
            <Dialog.Panel>
                <Dialog.Title>
                    <h2 className="mr-auto text-base font-medium">
                        Rechazar Solicitud
                    </h2>
                    <Button
                        variant="outline-secondary"
                        onClick={() => {
                            setSelectedReasons([]);
                            setShow(false);
                        }}
                        className="hidden sm:flex"
                    >
                        <Lucide icon="X" className="w-4 h-4" />
                    </Button>
                </Dialog.Title>

                <Dialog.Description className="grid grid-cols-12 gap-4 gap-y-3">
                    <div className="col-span-12">
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                            Selecciona una o más razones por las cuales se rechaza esta solicitud:
                        </p>
                        
                        <div className="space-y-3">
                            {reasons.map((reason, index) => (
                                <div 
                                    key={index}
                                    className="flex items-start p-3 border border-slate-200 dark:border-darkmode-400 rounded-lg hover:bg-slate-50 dark:hover:bg-darkmode-800/50 transition-colors cursor-pointer"
                                    onClick={() => handleReasonToggle(index)}
                                >
                                    <FormCheck.Input
                                        type="checkbox"
                                        checked={selectedReasons.includes(index)}
                                        onChange={() => handleReasonToggle(index)}
                                        className="mr-3 mt-0.5"
                                    />
                                    <label className="cursor-pointer flex-1 text-sm">
                                        {reason}
                                    </label>
                                </div>
                            ))}
                        </div>

                        {selectedReasons.length > 0 && (
                            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-1">
                                    Razones seleccionadas: {selectedReasons.length}
                                </p>
                                <ul className="text-xs text-blue-700 dark:text-blue-400 list-disc list-inside">
                                    {selectedReasons.map(i => (
                                        <li key={i}>{reasons[i]}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Dialog.Description>

                <Dialog.Footer className="text-right">
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => {
                            setSelectedReasons([]);
                            setShow(false);
                        }}
                        className="w-24 mr-2"
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="button"
                        variant="primary"
                        onClick={handleSubmit}
                        disabled={selectedReasons.length === 0}
                        className="w-24"
                    >
                        Enviar
                    </Button>
                </Dialog.Footer>
            </Dialog.Panel>
        </Dialog>
    );
}

export default RejectRequestModal;
