import { useState } from "react";
import DataTable from "@/components/DataTable";
import { DataTableColumn, DataTableAction } from "@/components/DataTable/useDataTableService";
import vehicles, { FakeVehicle } from "@/fakers/vehicles";
import Lucide from "@/components/Base/Lucide";

interface VehicleTableProps {
    filters?: {
        priceRanges: string[];
        vehicleTypes: string[];
    };
    className?: string;
    currentPage?: number;
    itemsPerPage?: number;
    onPageChange?: (page: number) => void;
    onItemsPerPageChange?: (items: number) => void;
}

function VehicleTable({ filters, className = "", currentPage = 1, itemsPerPage = 20, onPageChange, onItemsPerPageChange }: VehicleTableProps) {
    const [vehicleData] = useState<FakeVehicle[]>(vehicles.fakeVehicles());

    // Filtrar vehículos según los filtros aplicados
    const filteredVehicles = vehicleData.filter(vehicle => {
        // Filtro por precio
        const priceFilters = filters?.priceRanges || [];
        if (priceFilters.length > 0) {
            const price = vehicle.pricePerDay;
            const matchesPrice = priceFilters.some(range => {
                switch (range) {
                    case "10k-20k": return price >= 10000 && price < 20000;
                    case "20k-30k": return price >= 20000 && price < 30000;
                    case "30k-40k": return price >= 30000 && price < 40000;
                    case "40k+": return price >= 40000;
                    default: return false;
                }
            });
            if (!matchesPrice) return false;
        }

        // Filtro por tipo de vehículo
        const typeFilters = filters?.vehicleTypes || [];
        if (typeFilters.length > 0) {
            if (!typeFilters.includes(vehicle.type)) return false;
        }

        return true;
    });

    // Calcular paginación
    const totalItems = filteredVehicles.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedVehicles = filteredVehicles.slice(startIndex, endIndex);

    const columns: DataTableColumn<FakeVehicle>[] = [
        {
            key: "image",
            label: "Imagen",
            width: "15",
            visible: true,
            sortable: false,
            render: (value, row) => (
                <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100">
                    <img
                        src={row.image}
                        alt={row.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                        }}
                    />
                </div>
            )
        },
        {
            key: "name",
            label: "Vehículo",
            width: "25",
            visible: true,
            sortable: true,
            render: (value, row) => (
                <div className="font-medium text-slate-700">{row.name}</div>
            )
        },
        {
            key: "city",
            label: "Ciudad",
            width: "15",
            visible: true,
            sortable: true,
            render: (value) => (
                <div className="flex items-center">
                    <Lucide icon="MapPin" className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="text-slate-700">{value}</span>
                </div>
            )
        },
        {
            key: "passengers",
            label: "Pasajeros",
            width: "15",
            visible: true,
            sortable: true,
            render: (value) => (
                <div className="flex items-center">
                    <Lucide icon="Users" className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="text-slate-700">{value}</span>
                </div>
            )
        },
        {
            key: "pricePerDay",
            label: "Precio/día",
            width: "15",
            visible: true,
            sortable: true,
            render: (value) => (
                <div className="font-medium text-slate-700">
                    ${value.toLocaleString('es-CL')}
                </div>
            )
        },
    ];

    const actions: DataTableAction<FakeVehicle>[] = [
        {
            label: "Ver calendario",
            icon: "CalendarClock",
            onClick: (vehicle) => {
                console.log("Ver calendario:", vehicle.name);
            },
            variant: "primary"
        },
        {
            label: "Ver detalles",
            icon: "ZoomIn",
            onClick: (vehicle) => {
                console.log("Ver detalles:", vehicle.name);
            },
            variant: "secondary"
        }
    ];

    return (
        <div className={className}>
            <DataTable
                data={paginatedVehicles}
                columns={columns}
                dataTableActions={actions}
                loading={false}
                striped={true}
                bordered={true}
                hover={true}
            />

            {/* Paginación */}
            {totalItems > 0 && (
                <div className="flex justify-between items-center mt-4">
                    <select
                        value={itemsPerPage}
                        onChange={(e) => onItemsPerPageChange?.(Number(e.target.value))}
                        className="px-3 py-1 border rounded"
                    >
                        <option value={20}>20</option>
                        <option value={40}>40</option>
                        <option value={50}>50</option>
                    </select>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onPageChange?.(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Anterior
                        </button>
                        <span>Página {currentPage} de {totalPages}</span>
                        <button
                            onClick={() => onPageChange?.(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Siguiente
                        </button>
                    </div>
                </div>
            )}

            {filteredVehicles.length === 0 && (
                <div className="text-center py-12">
                    <Lucide icon="Search" className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                    <h3 className="text-lg font-medium text-slate-600 mb-2">
                        No se encontraron vehículos
                    </h3>
                    <p className="text-slate-500">
                        Intenta ajustar los filtros para ver más resultados
                    </p>
                </div>
            )}
        </div>
    );
}

export default VehicleTable;