import Button from "@/components/Base/Button";
import {Dialog} from "@/components/Base/Headless";
import VehicleDetail from "@/pages/External/SearchResult/Partials/VehicleDetail";
import DateSelector from "@/components/Common/Form/DateSelector";
import VehicleExtraItem from "@/pages/External/Components/VehicleExtraItem";
import "@/assets/css/vendors/simplebar.css";  // CSS de SimpleBar
import {useState} from "react";
import NiceScroll from "@/components/NiceScroll";
import { FormCheck } from "@/components/Base/Form";
import { createVehicleRequest } from "@/services/vehicleRequestService";
import SuccessModal from "@/pages/External/Request/Partials/SuccessModal";
import WarningModal from "@/pages/External/Request/Partials/WarningModal";

type VehicleRequestProps = {
    show : boolean,
    setShow: (newState : boolean) => void;
    vehicleId?: number; // ID del vehículo a solicitar
}

function VehicleRequest({show, setShow, vehicleId = 1} : VehicleRequestProps) {

    const [showSuccess, setShowSuccess] = useState(false);
    const [showWarning, setShowWarning] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [acceptWarranty, setAcceptWarranty] = useState(true);
    const [extraItem1Quantity, setExtraItem1Quantity] = useState(0);
    const [extraItem2Quantity, setExtraItem2Quantity] = useState(0);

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

    const [garantia] = useState<number>(300000);
    const precioPorNoche = 480000;
    
    const formatCLP = (value: number) => {
        return value.toLocaleString("es-CL", {
            style: "currency",
            currency: "CLP",
            minimumFractionDigits: 0,
        });
    };

    const totalNights = getDaysDifference(startDate, endDate);
    const precioNeto = precioPorNoche * totalNights;
    const precioExtra1 = 20000;
    const precioExtra2 = 20000;
    const totalExtras = (extraItem1Quantity * precioExtra1) + (extraItem2Quantity * precioExtra2);
    const subtotal = (acceptWarranty ? garantia : 0) + precioNeto;
    const iva = Math.round((subtotal + totalExtras) * 0.19);
    const totalConItems = subtotal + totalExtras + iva;

    // Función para enviar la solicitud
    const handleSubmitRequest = async () => {
        setIsLoading(true);
        try {
            await createVehicleRequest({
                vehicleId,
                startDate: convertToISODate(startDate),
                endDate: convertToISODate(endDate),
                acceptWarranty
            });
            
            setShow(false);
            setShowSuccess(true);
        } catch (error) {
            console.error('Error al crear solicitud:', error);
            alert('Error al crear la solicitud. Por favor, intenta nuevamente.');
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
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Marca</span>
                                    <span className="font-medium">{vehicle.brand?.name || 'N/A'}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Tipo</span>
                                    <span className="font-medium">{vehicle.vehicleType?.name || 'N/A'}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Capacidad</span>
                                    <span className="font-medium">{vehicle.seats || 'N/A'} personas</span>
                                </div>
                                <div className="flex flex-col col-span-2">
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
                                    {formatCLP(garantia)}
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

                        <div className="font-medium text-lg py-2 text-left">
                            ¿Desea agregar un artículo extra?
                        </div>

                        <div className=" text-center mb-4 py-4">
                            <VehicleExtraItem 
                                variant="counter" 
                                onQuantityChange={setExtraItem1Quantity}
                            />
                            <VehicleExtraItem 
                                variant="counter" 
                                onQuantityChange={setExtraItem2Quantity}
                            />
                        </div>
                    </NiceScroll>

                    {/* Bloque fijo inferior */}
                    <div
                        className="sticky bottom-0  dark:bg-slate-900 border-t border-slate-300 dark:border-slate-700 py-2 px-4 ">
                        <div className="md:text-2xl text-xl text-slate-800 dark:text-slate-200 ">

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
                                disabled={loading}
                            >
                                Cancelar
                            </Button>

                            <Button
                                type="button"
                                variant="primary"
                                className="w-40"
                                onClick={handleSubmitRequest}
                                disabled={isLoading}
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
