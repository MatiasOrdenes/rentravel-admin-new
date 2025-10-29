import React from 'react';
import Lucide from '@/components/Base/Lucide';
import Button from '@/components/Base/Button';

function MisVehiculos() {
  return (
    <div className="p-6">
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

      <div className="flex gap-6">
        {/* Panel Izquierdo (Placeholder) */}
        <div className="w-1/4 bg-slate-100 p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-2">Panel de Filtros</h2>
          <p className="text-sm text-slate-500">(Aquí irán los filtros)</p>
        </div>

        {/* Listado de Vehículos a la Derecha */}
        <div className="w-3/4">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-4">Listado</h2>
            <p className="text-center text-slate-500">
              (Aquí irá la tabla con los vehículos del asociado)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MisVehiculos;