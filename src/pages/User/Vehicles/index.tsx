import React, { useState, useEffect } from 'react';
import Lucide from '@/components/Base/Lucide';
import Button from '@/components/Base/Button';
import { Dialog } from '@/components/Base/Headless';
import DropzoneReact from "@/components/Base/Dropzone/DropzoneReact";
import axios from 'axios';
import { DropzoneElement } from "@/components/Base/Dropzone/index";

interface DocumentRequirement {
  id: string | number;
  name: string;
}
  
function VehiclesList() {
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const [documentos, setDocumentos] = useState<DocumentRequirement[]>([]);
  const dropzoneSingleRef = React.useRef<DropzoneElement | null>(null);
  useEffect(() => {
    axios.get("/api/document-requirements/applicable-to/vehicle")
      .then(res => {
        setDocumentos(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setDocumentos([]));
  }, []);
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

          {/* Modal super grande */}
          <Dialog
            size="xl"
            open={showAddVehicleModal}
            onClose={() => setShowAddVehicleModal(false)}
          >
            <Dialog.Panel className="p-10 min-h-[80vh] max-h-[90vh] overflow-y-auto">
          <div className="grid grid-cols-12 gap-8">
                {/* Izquierda: Formulario de datos del vehículo */}
                <div className="col-span-6">
                {/* Aquí irá el formulario del vehículo */}
                <h2 className="text-xl font-bold mb-4">Datos del Vehículo</h2>
                {/* Ejemplo de campo */}
                <input
                    type="text"
                    className="w-full border rounded px-3 py-2 mb-4"
                    placeholder="Tipo de vehículo"
                  />
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2 mb-4"
                    placeholder="Patente"
                  />
                  <input
                    type="number"
                    className="w-full border rounded px-3 py-2 mb-4"
                    placeholder="Precio Base"
                  />
              <input
                type="text"
                className="w-full border rounded px-3 py-2 mb-4"
                placeholder="Marca"
                />
                {/* Agrega más campos aquí según lo necesites */}
                </div>
            {/* Derecha: Dropzone arriba, tabla abajo */}
            <div className="col-span-6 flex flex-col h-full">
                {/* Dropzone arriba */}
                <div className="flex-1 flex flex-col justify-center items-center mb-4">
                  <h2 className="text-xl font-bold mb-4">Imagen del Vehículo</h2>
                  <DropzoneReact getRef={(el)=> {
    dropzoneSingleRef.current = el;
    }}
    options={{
                url: "https://httpbin.org/post",
                thumbnailWidth: 150,
                maxFilesize: 0.5,
                maxFiles: 1,
                headers: { "My-Awesome-Header": "header value" },
              }}
    className="dropzone"
    >
    <div className="text-lg font-medium">
        Drop files here or click to upload.
    </div>
    <div className="text-gray-600">
        This is just a demo dropzone. Selected files are
        <span className="font-medium">not</span> actually
        uploaded.
    </div>
</DropzoneReact>
                  
                </div>
                {/* Tabla de documentos abajo */}
                <div className="flex-1 flex flex-col justify-center items-center mt-4">
                  <h2 className="text-xl font-bold mb-4">Documentos Requeridos</h2>
                  <table className="w-full">
                      <tbody>
                        {documentos.map(doc => (
                          <tr key={doc.id}>
                            <td className="py-2">{doc.name}</td>
                            <td className="py-2">
                              <input type="file" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                  </table>
                </div>
            </div>
          </div>
                </Dialog.Panel>
          </Dialog>
  </div>
        );
}

export default VehiclesList;
