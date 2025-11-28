import Lucide from "@/components/Base/Lucide";
import { Vehicle } from "@/types/entities";

interface VehicleDetailsProps {
  vehicle?: Vehicle | null;
}

const VehicleDetails = ({ vehicle }: VehicleDetailsProps) => {
  if (!vehicle) {
    return (
      <div className="flex items-center justify-center p-8">
        <span className="text-slate-400">No hay datos del vehículo</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Encabezado */}
      <div className="flex flex-col gap-8">
        {/* Personal Data */}
        <div>
          <div className="text-xs uppercase text-slate-500 text-left">
            VEHICLE DATA
          </div>
          <div className="mt-3.5">
            <div className="flex items-center">
              <Lucide icon="Clipboard" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Nombre: {vehicle.nombre || '-'}
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Calendar" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Ubicación: {vehicle.city?.name || '-'}
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Clock" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Asientos:
              <div className="flex items-center text-xs font-medium rounded-md text-success bg-success/10 border border-success/10 px-1.5 py-px ml-1">
                <span className="-mt-px">{vehicle.seats || '-'}</span>
              </div>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Map" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Tipo de vehículo: {vehicle.vehicleType?.name || '-'}
            </div>
          </div>
        </div>

        {/* Contacts */}
        <div>
          <div className="text-xs uppercase text-slate-500 text-left">ADDITIONAL</div>
          <div className="mt-3.5">
            <div className="flex items-center">
              <Lucide icon="Clipboard" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Precio base:
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">
                {vehicle.basePrice ? `$${Math.round(vehicle.basePrice).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : '-'}
              </span>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="DollarSign" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Garantía:
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">
                {vehicle.warranty ? `$${Math.round(vehicle.warranty).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : '-'}
              </span>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Calendar" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Matrícula:
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">
                {vehicle.registerNumber || '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;

