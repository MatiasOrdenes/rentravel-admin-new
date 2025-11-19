import Lucide from "@/components/Base/Lucide";
import projectDetails from "@/fakers/project-details";
import vehicles from "@/fakers/vehicles";

const VehicleDetails = () => {
  const vehicle = vehicles.fakeVehicles()[0];
  const project = projectDetails.fakeProjectDetails()[0];

  return (
    <div className="flex flex-col">
      {/* Encabezado */}
      <div className="flex flex-col gap-8">
        {/* Personal Data */}
        <div>
          <div className="text-xs uppercase text-slate-500 text-left">
            Vehicle Data
          </div>
          <div className="mt-3.5">
            <div className="flex items-center">
              <Lucide icon="Clipboard" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Nombre: {vehicle.name}
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Calendar" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Ubicacion: {vehicle.city}
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Clock" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Pasajeros:
              <div className="flex items-center text-xs font-medium rounded-md text-success bg-success/10 border border-success/10 px-1.5 py-px ml-1">
                <span className="-mt-px">{vehicle.passengers}</span>
              </div>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Map" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Tipo de vehiculo: {vehicle.type}
            </div>
          </div>
        </div>

        {/* Contacts */}
        <div>
          <div className="text-xs uppercase text-slate-500 text-left">Additional</div>
          <div className="mt-3.5">
            <div className="flex items-center">
              <Lucide icon="Clipboard" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Garantia:
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">
                ${vehicle.price}
              </span>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Calendar" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Calificación:
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">
                {vehicle.rating}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
