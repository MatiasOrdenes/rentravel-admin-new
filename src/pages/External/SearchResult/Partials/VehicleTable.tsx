import vehicleData from "@/fakers/vehicles";
import Lucide from "@/components/Lucide";
import { useState } from "react";
import VehicleRequest from "@/pages/External/Request/VehicleRequest";

// Componente principal
const VehicleTable = () => {
  const vehicles = vehicleData.fakeVehicles();
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);

  const handleOpenRequestModal = (vehicle: any) => {
    console.log('🚗 Abriendo modal para vehículo:', vehicle);
    setSelectedVehicle(vehicle);
    setShowRequestModal(true);
    console.log('📋 Estado del modal:', showRequestModal);
  };

  return (
    <div>
      <div className="flex flex-col">
        <div
          id="headlessui-tabs-panel-:r4:"
          role="tabpanel"
          tabIndex={0}
          data-headlessui-state="selected"
          aria-labelledby="headlessui-tabs-tab-:r1:"
        >
          <div className="flex flex-col pb-5 sm:items-center sm:flex-row gap-y-2">
            <div>
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-search absolute inset-y-0 left-0 z-10 w-4 h-4 my-auto ml-3 stroke-[1.3] text-slate-500"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
                <input
                  type="text"
                  placeholder="Buscar vehículos..."
                  className="disabled:bg-slate-100 disabled:cursor-not-allowed dark:disabled:bg-darkmode-700/50 [&[readonly]]:bg-slate-100 [&[readonly]]:cursor-not-allowed [&[readonly]]:dark:bg-darkmode-700/50 transition duration-200 ease-in-out w-full text-sm border-slate-300/60 shadow-sm placeholder:text-slate-400/90 focus:ring-4 focus:ring-primary focus:ring-opacity-20 focus:border-primary focus:border-opacity-40 dark:bg-darkmode-700 dark:focus:ring-slate-700 dark:focus:ring-opacity-50 dark:placeholder:text-slate-500/80 pl-9 sm:w-64 rounded-[0.5rem]"
                />
              </div>
            </div>
            {/* --- CÓDIGO DE BOTONES RESTAURADO --- */}
            <div className="flex flex-col sm:flex-row gap-x-3 gap-y-2 sm:ml-auto">
              <div className="relative" data-headlessui-state="">
                <button
                  className="transition duration-200 border shadow-sm inline-flex items-center justify-center py-2 px-3 rounded-md font-medium focus:ring-4 focus:ring-primary focus:ring-opacity-20 focus-visible:outline-none dark:focus:ring-slate-700 dark:focus:ring-opacity-50 [&:hover:not(:disabled)]:bg-opacity-90 [&:hover:not(:disabled)]:border-opacity-90 [&:not(button)]:text-center disabled:opacity-70 disabled:cursor-not-allowed border-secondary text-slate-500 dark:border-darkmode-100/40 dark:text-slate-300 [&:hover:not(:disabled)]:bg-secondary/20 [&:hover:not(:disabled)]:dark:bg-darkmode-100/10 cursor-pointer w-full sm:w-auto"
                  id="headlessui-menu-button-:r5:"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  data-headlessui-state=""
                  type="button"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-download stroke-[1.3] w-4 h-4 mr-2"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" x2="12" y1="15" y2="3" />
                  </svg>
                  Export
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-down stroke-[1.3] w-4 h-4 ml-2"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div className="relative inline-block" data-headlessui-state="">
                <button
                  className="transition duration-200 border shadow-sm inline-flex items-center justify-center py-2 px-3 rounded-md font-medium focus:ring-4 focus:ring-primary focus:ring-opacity-20 focus-visible:outline-none dark:focus:ring-slate-700 dark:focus:ring-opacity-50 [&:hover:not(:disabled)]:bg-opacity-90 [&:hover:not(:disabled)]:border-opacity-90 [&:not(button)]:text-center disabled:opacity-70 disabled:cursor-not-allowed border-secondary text-slate-500 dark:border-darkmode-100/40 dark:text-slate-300 [&:hover:not(:disabled)]:bg-secondary/20 [&:hover:not(:disabled)]:dark:bg-darkmode-100/10 cursor-pointer w-full sm:w-auto"
                  aria-expanded="false"
                  data-headlessui-state=""
                  type="button"
                  id="headlessui-popover-button-:r6:"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-down-wide-narrow stroke-[1.3] w-4 h-4 mr-2"
                  >
                    <path d="m3 16 4 4 4-4" />
                    <path d="M7 20V4" />
                    <path d="M11 4h10" />
                    <path d="M11 8h7" />
                    <path d="M11 12h4" />
                  </svg>
                  Filter
                  <div className="flex items-center justify-center h-5 px-1.5 ml-2 text-xs font-medium border rounded-full bg-slate-100 dark:bg-darkmode-400">
                    3
                  </div>
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-auto xl:overflow-visible">
            <table className="w-full text-left border-b border-slate-200/60">
              {/* El thead y tbody que ya te había dado, que están correctos */}
              <thead className="">
                <tr className="">
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Vehículo
                  </td>
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Ciudad
                  </td>
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Pasajeros
                  </td>
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Opciones
                  </td>
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Precio / día
                  </td>
                  <td className="px-5 border-b dark:border-darkmode-300 py-4 font-medium border-t bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">
                    Garantia
                  </td>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="[&_td]:last:border-b-0">
                    
                    <td className="px-5 py-4 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="flex items-center">
                        <div className="w-40 h-40 image-fit zoom-in">
                          <img
                            alt={vehicle.name}
                            className="rounded-full shadow-md"
                            src={vehicle.image}
                          />
                        </div>
                        
                      </div>
                    </td>
                    <td className="px-5 py-4 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="text-slate-500 text-xs whitespace-nowrap">
                        {vehicle.city}
                      </div>
                    </td>
                    <td className="  px-12 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="whitespace-nowrap">
                        {vehicle.passengers}
                      </div>
                    </td>
                    <td className="px-5 py-4 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 text-slate-500 hover:text-primary">
                          <Lucide icon="ZoomIn" className="w-5 h-5" />
                        </button>
                        <button 
                          className="p-1 text-slate-500 hover:text-primary"
                          onClick={() => handleOpenRequestModal(vehicle)}
                          title="Solicitar vehículo"
                        >
                          <Lucide icon="CalendarClock" className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="whitespace-nowrap font-semibold">
                        {`$${Math.round(vehicle.price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                      </div>
                    </td>
                    <td className="px-5 py-4 border-b border-dashed dark:border-darkmode-300 dark:bg-darkmode-600">
                      <div className="whitespace-nowrap font-semibold">
                        {`$${Math.round(vehicle.price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal de solicitud de vehículo */}
      <VehicleRequest 
        show={showRequestModal}
        setShow={setShowRequestModal}
      />
    </div>
  );
};


// Corregido: Exportar el componente correcto
export default VehicleTable;
