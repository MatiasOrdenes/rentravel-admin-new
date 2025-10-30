import React, { useState } from 'react';
import Lucide from '@/components/Base/Lucide';
import Button from '@/components/Base/Button';
import NewVehicleForm from "@/pages/User/Vehicles/NewVehicleForm";

function VehiclesList() {
    const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);


    return (
        <div className="w-full p-4 box">
            {/* Top Bar Simplificado */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Mis Vehículos</h1>
                <Button
                    variant="primary"
                    onClick={() => setShowAddVehicleModal(true)}
                >
                    <Lucide icon="Plus" className="w-4 h-4 mr-2" />
                    Agregar Vehículo
                </Button>
            </div>
            <div className={"w-fullp-5"}>
                {/* Aquí irá la tabla de vehículos */}
            </div>

            <NewVehicleForm showModal={showAddVehicleModal} setShowModal={setShowAddVehicleModal} />

        </div>
    );
}

export default VehiclesList;
