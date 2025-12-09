import Button from "@/components/Base/Button";
import {Dialog} from "@/components/Base/Headless";
import VehicleDetail from "@/pages/External/SearchResult/Partials/VehicleDetail";
import VehicleSlider from "@/pages/External/SearchResult/Partials/VehicleSlider";
import DateSelector from "@/components/Common/Form/DateSelector";
import ExtraItemSelector from "@/components/ExtraItemSelector";
import "@/assets/css/vendors/simplebar.css";  // CSS de SimpleBar
import {useState, useEffect} from "react";
import NiceScroll from "@/components/NiceScroll";
import { FormCheck } from "@/components/Base/Form";
import { createVehicleRequest } from "@/services/vehicleRequestService";
import SuccessModal from "@/pages/External/Request/Partials/SuccessModal";
import WarningModal from "@/pages/External/Request/Partials/WarningModal";
import { Vehicle, ExtraItem } from "@/types/entities";
import { getExtraItemsByVehicle } from "@/services/extraItemService";
import { useAuth } from "@/contexts/AuthContext";

type VehicleRequestProps = {
    show : boolean,
    setShow: (newState : boolean) => void;
    vehicle?: Vehicle | null; // Vehículo completo
}

function VehicleRequest({show, setShow, vehicle} : VehicleRequestProps) {
    const { user } = useAuth();
    const vehicleId = vehicle?.id || 0;

    const [showSuccess, setShowSuccess] = useState(false);
    const [showWarning, setShowWarning] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [acceptWarranty, setAcceptWarranty] = useState(true);
    const [availableExtras, setAvailableExtras] = useState<ExtraItem[]>([]);
    const [selectedExtras, setSelectedExtras] = useState<Record<number, number>>({});

    // Fechas
    const [startDate, setStartDate] = useState<string>(
        new Date().toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
    );

    const [endDate, setEndDate] = useState<string>(
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
    );

    // Load extra items when vehicle changes
    useEffect(() => {
        if (vehicleId && vehicleId > 0 && show) {
            console.log('🔍 Cargando extras para vehículo:', vehicleId);
            getExtraItemsByVehicle(vehicleId)
                .then(items => {
                    console.log('✅ Extras recibidos:', items);
                    const activeExtras = items.filter(item => item.isActive && item.amount > 0);
                    console.log('✅ Extras activos y disponibles:', activeExtras);
                    setAvailableExtras(activeExtras);
                })
                .catch(error => {
                    console.error('❌ Error loading extra items:', error);
                    setAvailableExtras([]);
                });
        } else {
            console.log('⚠️ No se cargaron extras. vehicleId:', vehicleId, 'show:', show);
        }
    }, [vehicleId, show]);

    const handleExtraAmountChange = (extraItemId: number, amount: number) => {
        setSelectedExtras(prev => {
            if (amount === 0) {
                const newState = { ...prev };
                delete newState[extraItemId];
                return newState;
            }
            return { ...prev, [extraItemId]: amount };
        });
    };

    // Convertir fecha DD/MM/YYYY a YYYY-MM-DD
    const convertToISODate = (dateStr: string): string => {
        const [day, month, year] = dateStr.split("/");
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    };

    const getDaysDifference = (start: string, end: string) => {
        try {
            const [dayStart, monthStart, yearStart] = start.split("/").map(Number);
            const [dayEnd, monthEnd, yearEnd] = end.split("/").map(Number);

            const startD = new Date(yearStart, monthStart - 1, dayStart);
            const endD = new Date(yearEnd, monthEnd - 1, dayEnd);

            const diffTime = endD.getTime() - startD.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            return diffDays > 0 ? diffDays : 0;
        } catch {
            return 0;
        }
    };

    const basePrice = Number(vehicle?.basePrice) || 0;
    const warranty = Number(vehicle?.warranty) || 30000;
    
    const formatCLP = (value: number) => {
        // Formatear con separador de miles usando punto
        const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return '$' + formatted;
    };

    // Calcular directamente sin useMemo
    const totalNights = getDaysDifference(startDate, endDate);
    const precioNeto = basePrice * totalNights;
    
    // Calculate total extras from selected items
    const totalExtras = Object.entries(selectedExtras).reduce((sum, [extraItemId, amount]) => {
        const extraItem = availableExtras.find(item => item.id === Number(extraItemId));
        return sum + (extraItem ? extraItem.value * amount : 0);
    }, 0);
    
    const warrantyAmount = acceptWarranty ? warranty : 0;
    const subtotal = warrantyAmount + precioNeto;
    const iva = Math.round((precioNeto + totalExtras) * 0.19);
    const totalConItems = subtotal + totalExtras + iva;

    // Función para enviar la solicitud
    const handleSubmitRequest = async () => {
        // Validar que hay un vehículo válido
        if (!vehicleId || vehicleId === 0) {
            alert('No se ha seleccionado un vehículo válido');
            return;
        }

        setIsLoading(true);
        try {
            // Prepare extra items array for backend
            const extraItems = Object.entries(selectedExtras).map(([extraItemId, amount]) => ({
                extraItemId: Number(extraItemId),
                amount
            }));

            await createVehicleRequest({
                vehicleId,
                startDate: convertToISODate(startDate),
                endDate: convertToISODate(endDate),
                acceptWarranty,
                userId: user?.id, // Incluir userId del usuario autenticado
                extraItems: extraItems.length > 0 ? extraItems : undefined
            });
            
            setShow(false);
            setShowSuccess(true);
        } catch (error: any) {
            console.error('Error al crear solicitud:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Error al crear la solicitud. Por favor, intenta nuevamente.';
            alert(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Dialog
                staticBackdrop
                size="xl"
                open={show}
                onClose={() => setShow(false)}
            >
                <Dialog.Panel className="flex flex-col">
                    <Dialog.Title className="text-lg font-semibold">
                        Solicitud de Vehículo {vehicle ? `- ${vehicle.nombre}` : ''}
                    </Dialog.Title>
                    {/* Contenido del modal */}
                    <NiceScroll
                        className={"flex-1 max-h-[70vh] overflow-y-auto px-6"}
                        updateTracker={show}
                    >
                        {/* Imagen del vehículo */}
                        <div className="py-4">
                            <VehicleSlider vehicle={vehicle} />
                        </div>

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

                        <div className="grid grid-cols-12 gap-3 mt-2">
                            <div className="col-span-12 md:col-span-6  py-2">
                                <DateSelector label="Fecha de Inicio" value={startDate} onChange={setStartDate}/>
                            </div>
                            <div className="col-span-12 md:col-span-6 py-2">
                                <DateSelector label="Fecha de Fin" value={endDate} onChange={setEndDate}/>
                            </div>
                        </div>

                        <div className="mt-4 mb-4">
                            {totalNights > 0 ? (
                                <p className="text-slate-700 dark:text-slate-300 font-medium ">
                                    El precio es por noche, según las fechas seleccionadas tienes :{" "}
                                    <span className="font-semibold text-primary">
                                        {totalNights} {totalNights === 1 ? "noche" : "noches"}
                                    </span>
                                </p>
                            ) : (
                                <p className="text-slate-500 dark:text-slate-400 italic ">
                                    Selecciona una fecha de inicio y fin para calcular las noches.
                                </p>
                            )}
                        </div>

                        <div className="py-2 space-y-2 text-2xl text-slate-800 dark:text-slate-200">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <FormCheck.Input
                                        type="checkbox"
                                        checked={acceptWarranty}
                                        onChange={(e) => setAcceptWarranty(e.target.checked)}
                                    />
                                    <span>Garantía</span>
                                </div>
                                <span className={!acceptWarranty ? 'line-through text-slate-400' : ''}>
                                    {formatCLP(warranty)}
                                </span>
                            </div>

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

                            <div className="flex justify-between font-semibold border-t pt-2 mt-2">
                                <span>Sub Total</span>
                                <span className="text-primary">{formatCLP(subtotal)}</span>
                            </div>
                        </div>

                        {availableExtras.length > 0 && (
                            <>
                                <div className="font-medium text-lg py-2 text-left">
                                    ¿Desea agregar un artículo extra?
                                </div>

                                <div className="mb-4 py-4 space-y-3">
                                    {availableExtras.map(extraItem => (
                                        <ExtraItemSelector
                                            key={extraItem.id}
                                            extraItem={extraItem}
                                            selectedAmount={selectedExtras[extraItem.id] || 0}
                                            onAmountChange={(amount) => handleExtraAmountChange(extraItem.id, amount)}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </NiceScroll>

                    {/* Bloque fijo inferior */}
                    <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-300 dark:border-slate-700 py-2 px-4">
                        <div className="md:text-2xl text-xl text-slate-800 dark:text-slate-200">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-600">IVA</span>
                                <span className="font-semibold">{formatCLP(iva)}</span>
                            </div>
                            <div className="flex justify-between pt-2">
                                <span className="font-semibold">Sub Total con Items</span>
                                <span className="font-semibold text-lg text-blue-600">{formatCLP(totalConItems)}</span>
                            </div>
                        </div>

                        {/* Botones cancelar / realizar solicitud */}
                        <div className="text-center py-4 flex justify-end gap-4">
                            <Button
                                type="button"
                                variant="secondary"
                                className="w-24"
                                onClick={() => {
                                    setShow(false);
                                }}
                                disabled={isLoading}
                            >
                                Cancelar
                            </Button>

                            <Button
                                type="button"
                                variant="primary"
                                className="w-40"
                                onClick={handleSubmitRequest}
                                disabled={isLoading || !vehicleId || vehicleId === 0 || !startDate || !endDate}
                            >
                                {isLoading ? 'Enviando...' : 'Realizar Solicitud'}
                            </Button>
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>
            <SuccessModal show={showSuccess} setShow={setShowSuccess}/>
        </>
    );
}

export default VehicleRequest;
