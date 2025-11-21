import React, { useState } from "react";
import Dialog from "@/components/Base/Headless/Dialog";
import Lucide from "@/components/Base/Lucide";
import Button from "@/components/Base/Button";
import FormLabel from "@/components/Base/Form/FormLabel";
import FormTextarea from "@/components/Base/Form/FormTextarea";
import type { VehicleRequest } from "@/types/entities";

type Props = {
    show: boolean;
    setShow: (show: boolean) => void;
    request: VehicleRequest | null;
    onConfirm: (reason?: string) => void;
};

function RejectModal({ show, setShow, request, onConfirm }: Props) {
    const [rejectReason, setRejectReason] = useState("");

    const handleConfirm = () => {
        onConfirm(rejectReason || undefined);
        setRejectReason(""); // Reset
    };

    const handleClose = () => {
        setShow(false);
        setRejectReason(""); // Reset
    };

    return (
        <Dialog open={show} onClose={handleClose}>
            <Dialog.Panel>
                <div className="p-5 text-center">
                    <Lucide icon="CircleX" className="w-16 h-16 mx-auto mt-3 text-red-400" />
                    <div className="mt-5 text-3xl">Rechazar Solicitud</div>
                    <div className="mt-2 text-slate-500">
                        ¿Está seguro que desea rechazar la solicitud {request ? `#${request.id}` : ''}?
                    </div>
                    
                    {request && (
                        <div className="mt-4 p-4 bg-slate-50 rounded-lg text-left">
                            <div className="text-sm space-y-2">
                                <div>
                                    <span className="font-medium">Usuario:</span>{" "}
                                    {request.user 
                                        ? `${request.user.firstName} ${request.user.lastName}`
                                        : <span className="italic text-slate-400">Anónimo</span>
                                    }
                                </div>
                                <div>
                                    <span className="font-medium">Vehículo:</span>{" "}
                                    {request.vehicle?.nombre || '-'}
                                </div>
                                <div>
                                    <span className="font-medium">Fechas:</span>{" "}
                                    {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-5 text-left">
                        <FormLabel htmlFor="reject-reason">
                            Motivo del rechazo (opcional)
                        </FormLabel>
                        <FormTextarea
                            id="reject-reason"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Ingrese el motivo del rechazo..."
                            rows={4}
                            className="mt-2"
                        />
                        <p className="text-xs text-slate-500 mt-1">
                            Este motivo será registrado en el sistema
                        </p>
                    </div>
                </div>

                <div className="px-5 pb-8 text-center">
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={handleClose}
                        className="w-24 mr-1"
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="button"
                        variant="danger"
                        onClick={handleConfirm}
                    >
                        Rechazar Solicitud
                    </Button>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default RejectModal;
