import React from 'react';
import Lucide from '@/components/Base/Lucide';
import Button from '@/components/Base/Button';

function VehiclesList() {
  return (
    <div className="w-full p-4 box">
      {/* Top Bar Simplificado */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mis Vehículos</h1>
        <Button
          variant="primary"
          onClick={() => {
            // Lógica para abrir el modal
            alert("Abrir modal para agregar vehículo");
          }}
        >
          <Lucide icon="Plus" className="w-4 h-4 mr-2" />
          Agregar Vehículo
        </Button>
      </div>
      <div className={"w-fullp-5"}>

      </div>

    </div>
  );
}

export default VehiclesList;