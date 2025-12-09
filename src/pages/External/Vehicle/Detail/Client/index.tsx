import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import VehicleSlider from "@/pages/External/SearchResult/Partials/VehicleSlider";
import VehicleDetails from "@/pages/External/SearchResult/Partials/VehicleDetail";
import ExtraItemSelector from "@/components/ExtraItemSelector";
import { Vehicle, ExtraItem } from "@/types/entities";
import { getExtraItemsByVehicle } from "@/services/extraItemService";

interface VehicleModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
  vehicle: Vehicle | null;
}

const VehicleModal = ({ show, setShow, vehicle }: VehicleModalProps) => {
  const [availableExtras, setAvailableExtras] = useState<ExtraItem[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<Record<number, number>>({});

  useEffect(() => {
    if (vehicle?.id && show) {
      console.log('🔍 [VehicleModal Client] Cargando extras para vehículo:', vehicle.id);
      getExtraItemsByVehicle(vehicle.id)
        .then(items => {
          console.log('✅ [VehicleModal Client] Extras recibidos:', items);
          const activeItems = items.filter(item => item.isActive && item.amount > 0);
          console.log('✅ [VehicleModal Client] Extras activos:', activeItems);
          setAvailableExtras(activeItems);
        })
        .catch(error => {
          console.error('❌ [VehicleModal Client] Error loading extra items:', error);
          setAvailableExtras([]);
        });
    }
  }, [vehicle?.id, show]);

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

  return (
    <>
      {/* Modal */}
      <Transition show={show} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto"
          onClose={setShow}
        >
          {/* Fondo oscuro */}
          <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

          {/* Contenedor del modal */}
          <div className="flex justify-center items-start min-h-screen pt-3">
            <Dialog.Panel
              className="relative bg-white dark:bg-darkmode-700 rounded-xl shadow-lg 
              w-11/12 md:w-3/4 lg:w-2/3 mt-12 mb-12 p-0 overflow-hidden"
            >
              {/* 🔹 HEADER del modal */}
              <div className="flex items-center justify-between border-b px-6 p-3">
                <Dialog.Title className="text-base font-medium">
                  Detalle del Vehículo {vehicle ? `- ${vehicle.nombre}` : ''}
                </Dialog.Title>

                <button
                  onClick={() => setShow(false)}
                  className="text-gray-500 hover:text-black dark:hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* 🔹 CONTENIDO principal */}
              <div className="grid grid-cols-12 gap-4 p-4">
                {/* Slider (izquierda) */}
                <div className="col-span-12 md:col-span-7">
                  <VehicleSlider vehicle={vehicle} />
                </div>

                {/* Detalles (derecha) */}
                <div className="col-span-12 md:col-span-5 flex flex-col min-w-0 mt-0 md:mt-10">
                  <VehicleDetails vehicle={vehicle} />
                </div>

                {/* Artículos Extras Disponibles */}
                {availableExtras.length > 0 && (
                  <div className="col-span-12">
                    <h3 className="text-lg font-semibold mb-4">Artículos Extras Disponibles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {availableExtras.map(extraItem => (
                        <ExtraItemSelector
                          key={extraItem.id}
                          extraItem={extraItem}
                          selectedAmount={selectedExtras[extraItem.id] || 0}
                          onAmountChange={(amount) => handleExtraAmountChange(extraItem.id, amount)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default VehicleModal;
