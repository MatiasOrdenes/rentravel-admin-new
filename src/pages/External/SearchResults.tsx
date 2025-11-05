import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SearchFilters from '@/pages/SearchResults/components/SearchFilters';
import VehicleTable from '../SearchResults/components/VehicleTable';
import DestinationSelector from '../Landing/Sections/Sub/DestinationSelector';

interface FilterState {
    priceRanges: string[];
    vehicleTypes: string[];
}

function SearchResults() {
    const { t } = useTranslation("external");
    const location = useLocation();
    const [filters, setFilters] = useState<FilterState>({
        priceRanges: [],
        vehicleTypes: [],
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleItemsPerPageChange = (items: number) => {
        setItemsPerPage(items);
        setCurrentPage(1); // Reset a página 1 cuando cambia items por página
    };

    // Obtener parámetros de búsqueda desde la navegación
    const searchParams = location.state || {};

    const handleFiltersChange = (newFilters: FilterState) => {
        setFilters(newFilters);
        console.log('Filtros aplicados:', newFilters);
    };

    return (
        <div className="container w-full bg-transparent mx-auto px-4 ">

            {/* DestinationSelector - mantiene su estilo original */}
            <div className="mb-8">
                <div className="flex justify-center items-center w-full">
                    <div className="w-full max-w-full">
                        <DestinationSelector />
                    </div>
                </div>
            </div>
            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6">
                {/* Sidebar de filtros - en móvil va arriba */}
                <div className="lg:col-span-1 order-1 lg:order-1">
                    <div className="bg-white rounded-lg shadow-lg p-4">
                        <SearchFilters onFiltersChange={handleFiltersChange} />
                    </div>
                </div>

                {/* Tabla - en móvil va abajo */}
                <div className="lg:col-span-3 order-2 lg:order-2">
                    <div className="bg-white rounded-lg shadow-lg p-4">
                        <VehicleTable
                            filters={filters}
                            currentPage={currentPage}
                            itemsPerPage={itemsPerPage}
                            onPageChange={handlePageChange}
                            onItemsPerPageChange={handleItemsPerPageChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchResults;