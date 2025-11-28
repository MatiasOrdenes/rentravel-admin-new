import React from "react";
import Dialog from "@/components/Base/Headless/Dialog";
import Lucide from "@/components/Base/Lucide";
import Button from "@/components/Base/Button";
import type { VehicleRequest } from "@/types/entities";

type Props = {
    show: boolean;
    setShow: (show: boolean) => void;
    request: VehicleRequest | null;
};

function RejectedRequestModal({ show, setShow, request }: Props) {
    if (!request) return null;

    return (
        <Dialog open={show} onClose={() => setShow(false)}>
            <Dialog.Panel>
                <div className="p-5">
                    <div className="text-center">
                        <Lucide icon="CircleX" className="w-16 h-16 mx-auto mt-3 text-red-400" />
                        <div className="mt-5 text-3xl font-medium">Solicitud Rechazada</div>
                        <div className="mt-2 text-slate-500">
                            Tu solicitud #<span className="font-semibold">{request.id}</span> ha sido rechazada
                        </div>
                    </div>

                    <div className="mt-6 space-y-4">
                        {/* Información del vehículo */}
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-slate-200 rounded-lg flex items-center justify-center">
                                    <Lucide icon="Car" className="w-8 h-8 text-slate-500" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-lg">{request.vehicle?.nombre}</h4>
                                    <p className="text-sm text-slate-500">
                                        Patente: {request.vehicle?.registerNumber}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        Precio base: ${request.vehicle?.basePrice ? Math.round(request.vehicle.basePrice).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : '0'} / día
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Detalles de la reserva */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-xs text-slate-500 uppercase mb-1">Fecha Inicio</div>
                                <div className="font-semibold">
                                    {new Date(request.startDate).toLocaleDateString('es-CL', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-xs text-slate-500 uppercase mb-1">Fecha Fin</div>
                                <div className="font-semibold">
                                    {new Date(request.endDate).toLocaleDateString('es-CL', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Información de rechazo */}
                        {request.approvedAt && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <div className="flex items-start gap-3">
                                    <Lucide icon="Info" className="w-5 h-5 text-red-600 mt-0.5" />
                                    <div className="flex-1">
                                        <h5 className="font-semibold text-red-900 mb-1">
                                            Motivo del rechazo
                                        </h5>
                                        <p className="text-sm text-red-700">
                                            Tu solicitud fue rechazada el {new Date(request.approvedAt).toLocaleDateString('es-CL')}.
                                            Puedes realizar una nueva solicitud o contactar con el propietario del vehículo para más información.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Información adicional */}
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-start gap-3">
                                <Lucide icon="Lightbulb" className="w-5 h-5 text-blue-600 mt-0.5" />
                                <div className="flex-1">
                                    <h5 className="font-semibold text-blue-900 mb-1">
                                        ¿Qué puedes hacer?
                                    </h5>
                                    <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                                        <li>Intentar con fechas diferentes</li>
                                        <li>Buscar otros vehículos disponibles</li>
                                        <li>Contactar al propietario para aclarar dudas</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-5 pb-8 text-center">
                    <Button
                        type="button"
                        variant="primary"
                        onClick={() => setShow(false)}
                        className="w-full sm:w-auto"
                    >
                        Entendido
                    </Button>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default RejectedRequestModal;
