import React from "react";
import Lucide from "@/components/Base/Lucide";
import users from "@/fakers/users";
import projectDetails from "@/fakers/project-details";
import vehicles from "@/fakers/vehicles";

const VehicleDetails = () => {
  const vehicle = vehicles.fakeVehicles()[0];
  const project = projectDetails.fakeProjectDetails()[0];

  return (
    <div className="flex flex-col p-2">
      {/* Encabezado */}
      <div className="flex flex-col gap-8">
        {/* Personal Data */}
        <div>
          <div className="text-xs uppercase text-slate-500">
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
          <div className="text-xs uppercase text-slate-500">Additional</div>
          <div className="mt-3.5">
            <div className="flex items-center">
              <Lucide icon="Clipboard" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Garantia:
              <a
                href={`mailto:${vehicle.price}`}
                className="ml-1 text-primary whitespace-nowrap underline decoration-dotted decoration-primary/30 underline-offset-[3px]"
              >
                {vehicle.price}
              </a>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Calendar" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Calificación:
              <a
                href={`tel:${vehicle.rating}`}
                className="ml-1 text-primary whitespace-nowrap underline decoration-dotted decoration-primary/30 underline-offset-[3px]"
              >
                {vehicle.rating}
              </a>
            </div>
          </div>
        </div>

        {/* Estadisticas del Vehiculo */}
        <div>
          <div className="text-xs uppercase text-slate-500">Statistics</div>
          <div className="mt-3.5">
            <div className="flex items-center mt-3">
              <Lucide icon="Clock" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Distance:
              <div className="flex items-center text-xs font-medium rounded-md text-success bg-success/10 border border-success/10 px-1.5 py-px ml-1">
                <span className="-mt-px">400km</span>
              </div>
            </div>
            <div className="flex items-center mt-3">
              <Lucide icon="Map" className="w-4 h-4 mr-2 stroke-[1.3] text-slate-500" />
              Example del vehiculo
              <a
                href="#"
                className="ml-1 underline decoration-dotted decoration-primary/30 underline-offset-[3px]"
              >
                {project.title}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
