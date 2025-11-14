import Button from "@/components/Base/Button";
import { Dialog } from "@/components/Base/Headless";
import Lucide from "@/components/Lucide";
import VehicleDetail from "@/pages/External/SearchResult/Partials/VehicleDetail";
import DateSelector from "@/components/Common/Form/DateSelector";
import VehicleExtraItem from "@/pages/External/Components/VehicleExtraItem";
import "@/assets/css/vendors/simplebar.css";  // CSS de SimpleBar
import SimpleBar from "simplebar";           // La librería SimpleBar
import { useEffect, createRef, useState } from "react";  // Agregar createRef si no lo tienes


function MyTestingTable() {
    const [staticBackdropModalPreview, setStaticBackdropModalPreview] = useState(false);

    // 🔹 NUEVOS ESTADOS
    const [successModalPreview, setSuccessModalPreview] = useState(false);
    const [warningModalPreview, setWarningModalPreview] = useState(false);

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
    const [precioNeto] = useState<number>(480000);

    const formatCLP = (value: number) => {
        return value.toLocaleString("es-CL", {
            style: "currency",
            currency: "CLP",
            minimumFractionDigits: 0,
        });
    };

    const subtotal = garantia + precioNeto;
    const totalNights = getDaysDifference(startDate, endDate);
    const scrollableRef = createRef<HTMLDivElement>();
    useEffect(() => {
        if (scrollableRef.current) {
            new SimpleBar(scrollableRef.current);
        }
    }, [staticBackdropModalPreview]); // Se ejecuta cuando el modal se abre/cierra    

    return (
        <div>
            {/* Botón para abrir el modal principal */}
            <div className="text-center">
                <Button
                    variant="primary"
                    onClick={() => setStaticBackdropModalPreview(true)}
                >
                    Show Modal
                </Button>
            </div>

            {/* Modal principal */}
            <Dialog
                staticBackdrop
                size="lg"
                open={staticBackdropModalPreview}
                onClose={() => setStaticBackdropModalPreview(false)}
            >
                <Dialog.Panel className="max-h-[85vh] overflow-y-auto flex flex-col scrollable ">
                    <Dialog.Title className="text-lg font-semibold">
                        Solicitud de Vehículo
                    </Dialog.Title>
                    {/* Contenido del modal */}
                    <div className="flex-1 ">
                        <div className="py-2 px-4 text-center">
                            <VehicleDetail />
                        </div>

                        <div className="grid grid-cols-12">
                            <div className="col-span-12 md:col-span-6 p-2 py-2 px-6">
                                <DateSelector label="Fecha de Inicio" value={startDate} onChange={setStartDate} />
                            </div>
                            <div className="col-span-12 md:col-span-6 p-2 py-2 px-6">
                                <DateSelector label="Fecha de Fin" value={endDate} onChange={setEndDate} />
                            </div>
                        </div>

                        <div className="text-center mt-4 mb-4">
                            {totalNights > 0 ? (
                                <p className="text-slate-700 dark:text-slate-300 font-medium px-4">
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

                        <div className="py-2 px-4 space-y-2 text-2xl text-slate-800 dark:text-slate-200">
                            <div className="flex justify-between items-center">
                                <span>Garantía</span>
                                <span>{formatCLP(garantia)}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span>Precio Neto</span>
                                <span>{formatCLP(precioNeto)}</span>
                            </div>

                            <div className="flex justify-between items-center font-semibold border-t pt-2 mt-2">
                                <span>Sub Total</span>
                                <span className="text-primary">{formatCLP(subtotal)}</span>
                            </div>
                        </div>

                        <div className="font-medium text-lg py-2 px-4 text-left">
                            Desea agregar un articulo extra?
                        </div>

                        <div className="p-4 text-center mb-4">
                            <VehicleExtraItem variant="counter" />
                            <VehicleExtraItem variant="counter" />
                        </div>
                    </div>

                    {/* Bloque fijo inferior */}
                    <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-300 dark:border-slate-700 py-2 px-4">
                        <div className="md:text-2xl text-xl text-slate-800 dark:text-slate-200 ">
                            <div className="flex justify-between items-center">
                                <div>Sub Total con Items</div>
                                <div>{formatCLP(subtotal + 20000 + 20000)}</div>
                            </div>
                            <div className="flex justify-between items-center">
                                <div>IVA</div>
                                <div>{formatCLP(30000)}</div>
                            </div>
                        </div>

                        {/* Botones cancelar / realizar solicitud */}
                        <div className="text-center py-4 flex justify-end gap-4">
                            <Button
                                type="button"
                                variant="secondary"
                                className="w-24"
                                onClick={() => {
                                    setStaticBackdropModalPreview(false);
                                    setWarningModalPreview(true);
                                }}
                            >
                                Cancelar
                            </Button>

                            <Button
                                type="button"
                                variant="primary"
                                className="w-40"
                                onClick={() => {
                                    setStaticBackdropModalPreview(false);
                                    setSuccessModalPreview(true);
                                }}
                            >
                                Realizar Solicitud
                            </Button>
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>

            {/* MODAL SUCCESS (idéntico al tuyo, solo agregado) */}
            <Dialog
                open={successModalPreview}
                onClose={() => setSuccessModalPreview(false)}
            >
                <Dialog.Panel>
                    <div className="p-5 text-center">
                        <Lucide
                            icon="CircleCheck"
                            className="w-16 h-16 mx-auto mt-3 text-success"
                        />
                        <div className="mt-5 text-3xl">Solicitud enviada</div>
                        <div className="mt-2 text-slate-500">
                            Tu solicitud ha sido enviada correctamente.
                        </div>
                    </div>

                    <div className="px-5 pb-8 text-center">
                        <Button
                            type="button"
                            variant="primary"
                            onClick={() => setSuccessModalPreview(false)}
                            className="w-24"
                        >
                            Ok
                        </Button>
                    </div>

                    <div className="p-5 text-center border-t border-slate-200/60 dark:border-darkmode-400">
                        <a href="#" className="text-primary">
                            ¿Por qué veo este mensaje?
                        </a>
                    </div>
                </Dialog.Panel>
            </Dialog>

            {/* MODAL WARNING (idéntico al de ejemplo) */}
            <Dialog
                open={warningModalPreview}
                onClose={() => setWarningModalPreview(false)}
            >
                <Dialog.Panel className="text-center">
                    <div className="p-5 ">
                        <Lucide
                            icon="CircleX"
                            className="w-16 h-16 mx-auto mt-3 text-warning"
                        />
                        <div className="mt-5 text-3xl">Oops...</div>
                        <div className="mt-2 text-slate-500">
                            Algo salió mal.
                        </div>
                    </div>

                    <div className="px-5 pb-8 item-right">
                        <Button
                            type="button"
                            variant="primary"
                            onClick={() => setWarningModalPreview(false)}
                            className="w-24"
                        >
                            Ok
                        </Button>
                    </div>

                    <div className="p-5 text-center border-t border-slate-200/60 dark:border-darkmode-400">
                        <a href="#" className="text-primary">
                            Why do I have this issue?
                        </a>
                    </div>
                </Dialog.Panel>
            </Dialog>
        </div>
    );
}

export default MyTestingTable;
