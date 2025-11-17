import { useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import VehicleSlider from "@/pages/External/SearchResult/Partials/VehicleSlider";
import VehicleDetails from "@/pages/External/SearchResult/Partials/VehicleDetail";
import VehicleRentalHistory from "@/pages/External/SearchResult/Partials/VehicleRentalHistory";
import VehicleRenterList from "@/pages/External/Components/VehicleExtraItem";

const VehicleModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Botón para abrir */}
      <button
        className="px-4 py-2 bg-primary text-white rounded-lg"
        onClick={() => setIsOpen(true)}
      >
        Ver vehículo
      </button>

      {/* Modal */}
      <Transition show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto"
          onClose={setIsOpen}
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
                  Detalle del Vehículo
                </Dialog.Title>

                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-black dark:hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* 🔹 CONTENIDO principal */}
              <div className="grid grid-cols-12 gap-4 p-4">
                {/* Slider (izquierda) */}
                <div className="col-span-12 md:col-span-7">
                  <VehicleSlider />
                </div>

                {/* Detalles (derecha) */}
                <div className="col-span-12 md:col-span-5 flex flex-col min-w-0 mt-0 md:mt-10">
                  <VehicleDetails />
                </div>

                {/* Historial de arriendo */}
                <div className="col-span-12 w-full min-w-0 mt-4">
                  <VehicleRentalHistory />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
                <div className="col-span-12 w-full min-w-0  col-span-12 md:col-span-3">
                  <VehicleRenterList />
                </div>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default VehicleModal;
