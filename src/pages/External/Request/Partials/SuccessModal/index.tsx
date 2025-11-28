import {Dialog} from "@/components/Base/Headless";
import Lucide from "@/components/Lucide";
import Button from "@/components/Base/Button";
import { useState } from "react";

type SuccessModalProps = {
    show: any;
    setShow: (newState : boolean) => void;
};

function SuccessModal( {show, setShow} : SuccessModalProps ) {
    const [showInfo, setShowInfo] = useState(false);

    return (
        <>
        <Dialog
            open={show}
            onClose={() => setShow(false)}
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
                        onClick={() => setShow(false)}
                        className="w-24"
                    >
                        Ok
                    </Button>
                </div>

                <div className="p-5 text-center border-t border-slate-200/60 dark:border-darkmode-400">
                    <button 
                        onClick={() => setShowInfo(true)}
                        className="text-primary hover:underline"
                    >
                        ¿Cómo funciona el proceso?
                    </button>
                </div>
            </Dialog.Panel>
        </Dialog>

        {/* Modal de información del proceso */}
        <Dialog
            open={showInfo}
            onClose={() => setShowInfo(false)}
        >
            <Dialog.Panel>
                <Dialog.Title className="flex items-center gap-2">
                    <Lucide icon="Info" className="w-5 h-5 text-primary" />
                    <span>¿Cómo funciona el proceso de solicitud?</span>
                </Dialog.Title>
                
                <Dialog.Description className="p-5">
                    <div className="space-y-4 text-left">
                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-semibold">1</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 dark:text-slate-300">Solicitud Enviada</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Tu solicitud ha sido enviada al dueño del vehículo y está en estado pendiente.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-semibold">2</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 dark:text-slate-300">Revisión del Propietario</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    El dueño del vehículo revisará tu solicitud y podrá aprobarla o rechazarla. 
                                    Recibirás un mensaje con su respuesta.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-semibold">3</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 dark:text-slate-300">Notificación de Respuesta</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Cuando el propietario responda tu solicitud, podrás ver el estado actualizado 
                                    en "Mis Solicitudes" y leer el mensaje que te enviaron.
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                            <p className="text-sm text-blue-800 dark:text-blue-300">
                                <Lucide icon="Info" className="w-4 h-4 inline mr-1" />
                                Puedes revisar el estado de tus solicitudes en cualquier momento desde tu perfil.
                            </p>
                        </div>
                    </div>
                </Dialog.Description>

                <div className="px-5 pb-8 text-center">
                    <Button
                        type="button"
                        variant="primary"
                        onClick={() => setShowInfo(false)}
                        className="w-32"
                    >
                        Entendido
                    </Button>
                </div>
            </Dialog.Panel>
        </Dialog>
        </>
    );
}

export default SuccessModal;