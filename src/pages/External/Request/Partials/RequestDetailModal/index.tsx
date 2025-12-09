import { Dialog } from "@/components/Base/Headless";
import Button from "@/components/Base/Button";
import NiceScroll from "@/components/NiceScroll";
import TinySlider from "@/components/Base/TinySlider";
import "tiny-slider/dist/tiny-slider.css";
import type { VehicleRequest } from "@/types/entities";

type RequestDetailModalProps = {
    show: boolean;
    setShow: (show: boolean) => void;
    request: VehicleRequest | null;
};

function RequestDetailModal({ show, setShow, request }: RequestDetailModalProps) {
    if (!request) return null;

    const vehicle = request.vehicle;
    
    const formatCLP = (value: number) => {
        // Formatear con separador de miles usando punto
        const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return '$' + formatted;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getDaysDifference = (start: string, end: string) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = endDate.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 0;
    };

    const getStatusBadge = (approved: boolean | null) => {
        if (approved === null) {
            return <span className="px-2 py-1 rounded text-xs font-medium bg-warning/10 text-warning">Pendiente</span>;
        }
        if (approved) {
            return <span className="px-2 py-1 rounded text-xs font-medium bg-success/10 text-success">Aprobada</span>;
        }
        return <span className="px-2 py-1 rounded text-xs font-medium bg-danger/10 text-danger">Rechazada</span>;
    };

    const totalNights = getDaysDifference(request.startDate, request.endDate);
    const basePrice = vehicle?.basePrice || 0;
    const warranty = vehicle?.warranty || 0;
    const precioNeto = basePrice * totalNights;
    const iva = Math.round(precioNeto * 0.19);
    const total = (request.acceptWarranty ? warranty : 0) + precioNeto + iva;

    // Información de comisión (si está disponible)
    const hasCommission = request.commission && request.commission.totalAmount > 0;
    const commission = request.commission || {
        totalAmount: total,
        commissionPercentage: 0,
        commissionAmount: 0,
        netEarnings: total
    };

    return (
        <Dialog
            staticBackdrop
            size="xl"
            open={show}
            onClose={() => setShow(false)}
        >
            <Dialog.Panel className="flex flex-col">
                <Dialog.Title className="flex items-center justify-between">
                    <span className="text-lg font-semibold">
                        Detalle de Solicitud #{request.id}
                    </span>
                    {getStatusBadge(request.approved)}
                </Dialog.Title>

                <NiceScroll
                    className="flex-1 max-h-[70vh] overflow-y-auto px-6"
                    updateTracker={show}
                >
                    {/* Carrusel de imágenes del vehículo */}
                    {vehicle && (
                        <div className="py-4">
                            {vehicle.images && vehicle.images.length > 0 ? (
                                <TinySlider options={{
                                    mode: 'gallery',
                                    controls: true,
                                    nav: true,
                                    speed: 500,
                                }}>
                                    {vehicle.images.map((image) => (
                                        <div key={image.id} className="aspect-[4/3] px-2">
                                            <div className="h-full w-full overflow-hidden rounded-md">
                                                <img 
                                                    alt={vehicle.nombre || 'Vehículo'} 
                                                    src={image.image}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </TinySlider>
                            ) : (
                                <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-700 rounded-md flex items-center justify-center">
                                    <span className="text-slate-400 dark:text-slate-500">Sin imágenes disponibles</span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Información del vehículo */}
                    {vehicle && (
                        <div className="py-4 grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-500 dark:text-slate-400">Vehículo</span>
                                <span className="font-medium">{vehicle.nombre}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-500 dark:text-slate-400">Tipo</span>
                                <span className="font-medium">{vehicle.vehicleType?.name || 'N/A'}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-500 dark:text-slate-400">Capacidad</span>
                                <span className="font-medium">{vehicle.seats || 'N/A'} personas</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-500 dark:text-slate-400">Ciudad</span>
                                <span className="font-medium">{vehicle.city?.name || 'N/A'}</span>
                            </div>
                        </div>
                    )}

                    {/* Fechas de la solicitud */}
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <span className="text-xs text-slate-500 dark:text-slate-400">Fecha de Inicio</span>
                            <span className="font-medium text-lg">{formatDate(request.startDate)}</span>
                        </div>
                        <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <span className="text-xs text-slate-500 dark:text-slate-400">Fecha de Fin</span>
                            <span className="font-medium text-lg">{formatDate(request.endDate)}</span>
                        </div>
                    </div>

                    <div className="mt-4 mb-4">
                        {totalNights > 0 && (
                            <p className="text-slate-700 dark:text-slate-300 font-medium">
                                Total de{" "}
                                <span className="font-semibold text-primary">
                                    {totalNights} {totalNights === 1 ? "noche" : "noches"}
                                </span>
                            </p>
                        )}
                    </div>

                    {/* Resumen de precios */}
                    <div className="py-2 space-y-2 text-2xl text-slate-800 dark:text-slate-200">
                        {request.acceptWarranty && (
                            <div className="flex justify-between items-center">
                                <span>Garantía</span>
                                <span>{formatCLP(warranty)}</span>
                            </div>
                        )}

                        <div className="flex justify-between">
                            <span>Precio por noche</span>
                            <span>{formatCLP(basePrice)}</span>
                        </div>

                        {totalNights > 0 && (
                            <div className="flex justify-between">
                                <span>Precio Neto ({totalNights} {totalNights === 1 ? 'noche' : 'noches'})</span>
                                <span>{formatCLP(precioNeto)}</span>
                            </div>
                        )}

                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-600">IVA (19%)</span>
                            <span className="font-semibold">{formatCLP(iva)}</span>
                        </div>

                        {/* Artículos Extras */}
                        {request.extraItems && request.extraItems.length > 0 && (
                            <div className="mt-4 pt-4 border-t">
                                <h3 className="text-base font-semibold mb-3 text-slate-700 dark:text-slate-300">
                                    🎒 Artículos Extras Incluidos
                                </h3>
                                <div className="space-y-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg">
                                    {request.extraItems.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center text-sm">
                                            <div className="flex-1">
                                                <span className="font-medium">{item.extraItem?.name}</span>
                                                <span className="text-slate-500 dark:text-slate-400 ml-2">
                                                    x{item.amount}
                                                </span>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                                    {formatCLP(item.value)} c/u
                                                </div>
                                                <div className="font-semibold">
                                                    {formatCLP(item.total)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 font-semibold">
                                        <span>Subtotal Extras</span>
                                        <span className="text-primary">
                                            {formatCLP(request.extraItems.reduce((sum, item) => sum + Number(item.total), 0))}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between pt-2 font-semibold">
                            <span>Total</span>
                            <span className="text-lg text-blue-600">{formatCLP(total)}</span>
                        </div>

                        {/* Información de Comisión y Ganancia (solo para propietarios) */}
                        {hasCommission && (
                            <div className="mt-6 pt-4 border-t-2 border-slate-300 dark:border-slate-600">
                                <h3 className="text-lg font-semibold mb-3 text-primary">💰 Tu Ganancia</h3>
                                
                                <div className="space-y-2 bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-lg">
                                    <div className="flex justify-between">
                                        <span className="text-base">Monto Total</span>
                                        <span className="font-medium">{formatCLP(commission.totalAmount)}</span>
                                    </div>
                                    
                                    <div className="flex justify-between text-warning">
                                        <span className="text-base">
                                            Comisión Plataforma ({commission.commissionPercentage}%)
                                        </span>
                                        <span className="font-medium">- {formatCLP(commission.commissionAmount)}</span>
                                    </div>
                                    
                                    <div className="flex justify-between pt-3 border-t-2 border-primary/20">
                                        <span className="text-xl font-bold">Ganancia Neta</span>
                                        <span className="text-2xl font-bold text-success">
                                            {formatCLP(commission.netEarnings)}
                                        </span>
                                    </div>
                                </div>
                                
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">
                                    Esta es la cantidad que recibirás después de la comisión de la plataforma
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Información de aprobación */}
                    {request.approved !== null && request.approvedAt && (
                        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <h3 className="font-semibold mb-2">Información de la respuesta</h3>
                            <div className="space-y-2 text-sm">
                                <div>
                                    <span className="text-slate-500">Estado:</span>{" "}
                                    <span className={request.approved ? "text-success font-medium" : "text-danger font-medium"}>
                                        {request.approved ? "Aprobada" : "Rechazada"}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Fecha de respuesta:</span>{" "}
                                    <span className="font-medium">{formatDate(request.approvedAt)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </NiceScroll>

                <div className="px-5 pb-8 text-center border-t pt-4">
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setShow(false)}
                        className="w-24"
                    >
                        Cerrar
                    </Button>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default RequestDetailModal;
