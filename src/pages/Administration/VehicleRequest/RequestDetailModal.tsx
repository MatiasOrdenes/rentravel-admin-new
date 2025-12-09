import React from "react";
import Dialog from "@/components/Base/Headless/Dialog";
import Lucide from "@/components/Base/Lucide";
import Button from "@/components/Base/Button";
import type { VehicleRequest } from "@/types/entities";
import { calculateCommission, formatCLP } from "@/utils/commission";

type Props = {
    show: boolean;
    setShow: (show: boolean) => void;
    request: VehicleRequest | null;
    onApprove?: () => void;
    onReject?: () => void;
};

function RequestDetailModal({ show, setShow, request, onApprove, onReject }: Props) {
    if (!request) return null;

    // Calcular días de renta
    const startDate = new Date(request.startDate);
    const endDate = new Date(request.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

    // Calcular precio base
    const basePrice = Number(request.vehicle?.basePrice) || 0;
    const basePriceTotal = basePrice * days;

    // Calcular garantía si aplica
    const warranty = request.acceptWarranty ? 30000 : 0;

    // Calcular IVA (19% solo sobre precio base)
    const iva = Math.round(basePriceTotal * 0.19);

    // Total = Precio base + IVA + Garantía
    const totalAmount = basePriceTotal + iva + warranty;

    // Calcular comisión y ganancias
    const financialBreakdown = calculateCommission(totalAmount);

    const isPending = request.approved === null;

    return (
        <Dialog open={show} onClose={() => setShow(false)} size="md">
            <Dialog.Panel>
                <div className="p-5">
                    {/* Header */}
                    <div className="flex items-center mb-5">
                        <Lucide icon="FileText" className="w-8 h-8 text-primary mr-3" />
                        <div>
                            <h3 className="text-xl font-medium">Detalle de Solicitud #{request.id}</h3>
                            <p className="text-sm text-slate-500">Información completa de la reserva</p>
                        </div>
                    </div>

                    {/* Información del Usuario */}
                    <div className="mb-4 p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-medium text-sm mb-2 flex items-center">
                            <Lucide icon="User" className="w-4 h-4 mr-2" />
                            Usuario
                        </h4>
                        <div className="text-sm space-y-1">
                            <p><strong>Nombre:</strong> {request.user ? `${request.user.firstName} ${request.user.lastName}` : 'Anónimo'}</p>
                            <p><strong>Email:</strong> {request.user?.email || '-'}</p>
                        </div>
                    </div>

                    {/* Información del Vehículo */}
                    <div className="mb-4 p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-medium text-sm mb-2 flex items-center">
                            <Lucide icon="Car" className="w-4 h-4 mr-2" />
                            Vehículo
                        </h4>
                        <div className="text-sm space-y-1">
                            <p><strong>Nombre:</strong> {request.vehicle?.nombre || '-'}</p>
                            <p><strong>Patente:</strong> {request.vehicle?.registerNumber || '-'}</p>
                            <p><strong>Precio base:</strong> {formatCLP(basePrice)} / día</p>
                        </div>
                    </div>

                    {/* Fechas */}
                    <div className="mb-4 p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-medium text-sm mb-2 flex items-center">
                            <Lucide icon="Calendar" className="w-4 h-4 mr-2" />
                            Fechas de Reserva
                        </h4>
                        <div className="text-sm space-y-1">
                            <p><strong>Inicio:</strong> {startDate.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            <p><strong>Fin:</strong> {endDate.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            <p><strong>Total días:</strong> {days} día{days > 1 ? 's' : ''}</p>
                        </div>
                    </div>

                    {/* Desglose de Precios */}
                    <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-medium text-sm mb-3 flex items-center text-blue-900">
                            <Lucide icon="DollarSign" className="w-4 h-4 mr-2" />
                            Desglose de Precios
                        </h4>
                        <div className="text-sm space-y-2">
                            <div className="flex justify-between">
                                <span>Precio base ({days} día{days > 1 ? 's' : ''}):</span>
                                <span className="font-medium">{formatCLP(basePriceTotal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>IVA (19%):</span>
                                <span className="font-medium">{formatCLP(iva)}</span>
                            </div>
                            {warranty > 0 && (
                                <div className="flex justify-between">
                                    <span>Garantía:</span>
                                    <span className="font-medium">{formatCLP(warranty)}</span>
                                </div>
                            )}
                            <div className="border-t border-blue-300 pt-2 mt-2">
                                <div className="flex justify-between text-base font-bold text-blue-900">
                                    <span>Total Cliente:</span>
                                    <span>{formatCLP(totalAmount)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Ganancias del Propietario */}
                    <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200">
                        <h4 className="font-medium text-sm mb-3 flex items-center text-green-900">
                            <Lucide icon="TrendingUp" className="w-4 h-4 mr-2" />
                            Ganancias del Propietario
                        </h4>
                        <div className="text-sm space-y-2">
                            <div className="flex justify-between">
                                <span>Comisión plataforma ({financialBreakdown.commissionPercentage}%):</span>
                                <span className="font-medium text-red-600">- {formatCLP(financialBreakdown.commissionAmount)}</span>
                            </div>
                            <div className="flex justify-between text-xs text-slate-600">
                                <span className="italic">Rango: {financialBreakdown.tier}</span>
                            </div>
                            <div className="border-t border-green-300 pt-2 mt-2">
                                <div className="flex justify-between text-base font-bold text-green-900">
                                    <span>Ganancia Neta:</span>
                                    <span>{formatCLP(financialBreakdown.ownerEarnings)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Estado */}
                    <div className={`mb-4 p-4 rounded-lg ${
                        isPending ? 'bg-yellow-50 border border-yellow-200' :
                        request.approved ? 'bg-green-50 border border-green-200' :
                        'bg-red-50 border border-red-200'
                    }`}>
                        <h4 className="font-medium text-sm mb-2 flex items-center">
                            <Lucide icon="Info" className="w-4 h-4 mr-2" />
                            Estado
                        </h4>
                        <p className="text-sm">
                            {isPending && <span className="text-yellow-700 font-medium">⏳ Pendiente de aprobación</span>}
                            {request.approved === true && <span className="text-green-700 font-medium">✅ Aprobada</span>}
                            {request.approved === false && <span className="text-red-700 font-medium">❌ Rechazada</span>}
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 flex gap-2">
                    {isPending && onApprove && onReject && (
                        <>
                            <Button
                                type="button"
                                variant="success"
                                onClick={() => {
                                    onApprove();
                                    setShow(false);
                                }}
                                className="flex-1"
                            >
                                <Lucide icon="CircleCheck" className="w-4 h-4 mr-2" />
                                Aprobar
                            </Button>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    onReject();
                                    setShow(false);
                                }}
                                className="flex-1"
                            >
                                <Lucide icon="CircleX" className="w-4 h-4 mr-2" />
                                Rechazar
                            </Button>
                        </>
                    )}
                    {!isPending && (
                        <Button
                            type="button"
                            variant="outline-secondary"
                            onClick={() => setShow(false)}
                            className="w-full"
                        >
                            Cerrar
                        </Button>
                    )}
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default RequestDetailModal;
