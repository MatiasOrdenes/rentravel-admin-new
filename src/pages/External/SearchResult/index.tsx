import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchVehicles, SearchVehiclesParams } from '@/services/vehicleService';
import SearchFilters from '@/pages/External/SearchResult/Partials/SearchFilters';
import MockDestinationSelector from '../../Landing/Sections/Sub/MockDestinationSelector';
import Lucide from "@/components/Base/Lucide";
import Pagination from "@/components/Base/Pagination";
import { FormSelect } from "@/components/Base/Form";
import { formatCurrency } from "@/utils/helper";
import Table from "@/components/Base/Table";
import LoadingIcon from '@/components/Base/LoadingIcon';
import type { Vehicle } from '@/types/entities';
import _ from "lodash";
import VehicleRequest from '@/pages/External/Request/VehicleRequest';
import VehicleModalClient from '@/pages/External/Vehicle/Detail/Client';

export interface FilterState {
    priceRanges: string[];
    vehicleTypes: string[];
}

function Index() {
    const [searchParams] = useSearchParams();
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [total, setTotal] = useState(0);

    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedVehicleForDetail, setSelectedVehicleForDetail] = useState<Vehicle | null>(null);

    const [showRequestModal, setShowRequestModal] = useState(false);
    const [selectedVehicleForRequest, setSelectedVehicleForRequest] = useState<Vehicle | null>(null);

    const [activeFilters, setActiveFilters] = useState<FilterState>({
        priceRanges: [],
        vehicleTypes: [],
    });

    // Resetear a página 1 cuando cambian los parámetros de búsqueda
    useEffect(() => {
        setCurrentPage(1);
    }, [searchParams.get('cityId'), searchParams.get('startDate'), searchParams.get('endDate')]);

    useEffect(() => {
        performSearch();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        searchParams.get('cityId'), 
        searchParams.get('startDate'), 
        searchParams.get('endDate'),
        currentPage, 
        perPage, 
        JSON.stringify(activeFilters) // Convertir a string para comparación por valor
    ]);

    const performSearch = async () => {
        const cityId = searchParams.get('cityId');
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');

        if (!cityId || !startDate || !endDate) {
            return;
        }

        try {
            setLoading(true);
            const params: SearchVehiclesParams = {
                cityId: parseInt(cityId),
                startDate,
                endDate,
                page: currentPage,
                perPage: perPage,
            };

            if (activeFilters.vehicleTypes.length > 0) {
                params.vehicleTypeId = parseInt(activeFilters.vehicleTypes[0]);
            }

            if (activeFilters.priceRanges.length > 0) {
                const ranges = activeFilters.priceRanges.map(range => {
                    switch(range) {
                        case '10k-20k': return { min: 10000, max: 20000 };
                        case '20k-30k': return { min: 20000, max: 30000 };
                        case '30k-40k': return { min: 30000, max: 40000 };
                        case '40k+': return { min: 40000, max: 999999 };
                        default: return { min: 0, max: 999999 };
                    }
                });
                
                const minPrice = Math.min(...ranges.map(r => r.min));
                const maxPrice = Math.max(...ranges.map(r => r.max));
                
                params.priceMin = minPrice;
                params.priceMax = maxPrice;
            }

            const result = await searchVehicles(params);
            setVehicles(result.items);
            setTotalPages(result.totalPages);
            setTotal(result.total);
        } catch (error) {
            console.error('Error al buscar vehículos:', error);
            setVehicles([]);
        } finally {
            setLoading(false);
        }
    };

    const getVehicleMainImage = (vehicle: Vehicle): string => {
        if (vehicle.images && vehicle.images.length > 0) {
            const selected = vehicle.images.find(img => img.isSelected);
            return selected?.image || vehicle.images[0].image;
        }
        return '/placeholder-vehicle.png';
    };

    const handleFiltersChange = (newFilters: FilterState) => {
        setActiveFilters(newFilters);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleShowDetail = (vehicle: Vehicle) => {
        setSelectedVehicleForDetail(vehicle);
        setShowDetailModal(true);
    };

    const handleShowRequestModal = (vehicle: Vehicle) => {
        setSelectedVehicleForRequest(vehicle);
        setShowRequestModal(true);
    };

    return (
        <div className="container w-full bg-transparent mx-auto px-4 py-6">
            {/* Buscador compacto horizontal - conectado a la API */}
            <MockDestinationSelector />

            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6 mb-10">
                <div className="lg:col-span-1">
                    <SearchFilters onFiltersChange={handleFiltersChange} />
                </div>

                <div className="lg:col-span-3 flex flex-col box ">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-y-2 p-5 border-b">
                        <h2 className="text-lg font-medium">
                            {loading ? 'Buscando...' : `${total} vehículos encontrados`}
                        </h2>
                    </div>

                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <LoadingIcon icon="oval" className="w-12 h-12" />
                        </div>
                    ) : vehicles.length === 0 ? (
                        <div className="p-10 text-center">
                            <Lucide icon="SearchX" className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">No se encontraron vehículos</h3>
                            <p className="text-slate-600">
                                Intenta ajustar tus filtros o cambiar las fechas de búsqueda
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-auto xl:overflow-visible">
                                <Table className="border-b border-dashed border-slate-200/80">
                                    <Table.Thead>
                                        <Table.Tr>
                                            <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                                <div className="px-6 py-4 font-medium bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                                    Imagen
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                                <div className="px-5 py-4 font-medium bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                                    Vehículo
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                                <div className="px-5 py-4 font-medium text-center bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                                    Pasajeros
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                                <div className="px-5 py-4 font-medium text-center bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                                    Opciones
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                                <div className="px-5 py-4 font-medium text-right bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                                    Precio/día
                                                </div>
                                            </Table.Td>
                                        </Table.Tr>
                                    </Table.Thead>
                                    <Table.Tbody>
                                        {vehicles.map((vehicle) => (
                                            <Table.Tr
                                                key={vehicle.id}
                                                className="[&_td]:last:border-b-0 [&_td]:first:pt-5"
                                            >
                                                <Table.Td className="py-3.5 border-dashed dark:bg-darkmode-600">
                                                    <div className="flex items-center">
                                                        <div className="w-20 h-20 image-fit zoom-in">
                                                            <img
                                                                src={getVehicleMainImage(vehicle)}
                                                                alt={vehicle.nombre}
                                                                className="rounded-full shadow-[0px_0px_0px_2px_#fff,_1px_1px_5px_rgba(0,0,0,0.32)] dark:shadow-[0px_0px_0px_2px_#3f4865,_1px_1px_5px_rgba(0,0,0,0.32)]"
                                                            />
                                                        </div>
                                                    </div>
                                                </Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                                    <div className="whitespace-nowrap">
                                                        <div className="flex items-center gap-2.5">
                                                            <a href="#">{vehicle.nombre}</a>
                                                        </div>
                                                        <div className="text-slate-500 text-xs mt-0.5">
                                                            {vehicle.city?.name}
                                                        </div>
                                                    </div>
                                                </Table.Td>
                                                <Table.Td className="py-4 text-center border-dashed dark:bg-darkmode-600">
                                                    <div className="whitespace-nowrap">
                                                        {vehicle.seats ? (
                                                            <div className="flex items-center justify-center gap-1">
                                                                <Lucide icon="Users" className="w-4 h-4 text-slate-500" />
                                                                <span>{vehicle.seats}</span>
                                                            </div>
                                                        ) : '-'}
                                                    </div>
                                                </Table.Td>
                                                <Table.Td className="py-4 text-center border-dashed dark:bg-darkmode-600">
                                                    <div className="flex items-center justify-center gap-x-4">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleShowDetail(vehicle)}
                                                            className="text-slate-500 hover:text-primary"
                                                        >
                                                            <Lucide icon="ZoomIn" className="w-5 h-5" />
                                                        </button>
                                                        <button 
                                                            type="button"
                                                            onClick={() => handleShowRequestModal(vehicle)}
                                                            className="text-slate-500 hover:text-primary"
                                                        >
                                                            <Lucide icon="CalendarClock" className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </Table.Td>
                                                <Table.Td className="py-4 text-right border-dashed dark:bg-darkmode-600">
                                                    <div className="whitespace-nowrap font-medium">
                                                        ${formatCurrency(Number(vehicle.basePrice) || 0)}
                                                    </div>
                                                </Table.Td>
                                            </Table.Tr>
                                        ))}
                                    </Table.Tbody>
                                </Table>
                            </div>

                            <div className="flex flex-col-reverse flex-wrap items-center flex-reverse gap-y-2 sm:flex-row p-2">
                                <Pagination className="flex-1 w-full mr-auto sm:w-auto [&_a]:shadow-none">
                                    {currentPage === 1 ? (
                                        <Pagination.Link className="opacity-50 cursor-not-allowed">
                                            <Lucide icon="ChevronsLeft" className="w-4 h-4" />
                                        </Pagination.Link>
                                    ) : (
                                        <Pagination.Link onClick={() => handlePageChange(1)}>
                                            <Lucide icon="ChevronsLeft" className="w-4 h-4" />
                                        </Pagination.Link>
                                    )}
                                    
                                    {currentPage === 1 ? (
                                        <Pagination.Link className="opacity-50 cursor-not-allowed">
                                            <Lucide icon="ChevronLeft" className="w-4 h-4" />
                                        </Pagination.Link>
                                    ) : (
                                        <Pagination.Link onClick={() => handlePageChange(currentPage - 1)}>
                                            <Lucide icon="ChevronLeft" className="w-4 h-4" />
                                        </Pagination.Link>
                                    )}
                                    
                                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                                        let pageNum;
                                        if (totalPages <= 5) {
                                            pageNum = i + 1;
                                        } else if (currentPage <= 3) {
                                            pageNum = i + 1;
                                        } else if (currentPage >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                        } else {
                                            pageNum = currentPage - 2 + i;
                                        }
                                        
                                        return (
                                            <Pagination.Link
                                                key={pageNum}
                                                active={pageNum === currentPage}
                                                onClick={() => handlePageChange(pageNum)}
                                            >
                                                {pageNum}
                                            </Pagination.Link>
                                        );
                                    })}

                                    {currentPage === totalPages ? (
                                        <Pagination.Link className="opacity-50 cursor-not-allowed">
                                            <Lucide icon="ChevronRight" className="w-4 h-4" />
                                        </Pagination.Link>
                                    ) : (
                                        <Pagination.Link onClick={() => handlePageChange(currentPage + 1)}>
                                            <Lucide icon="ChevronRight" className="w-4 h-4" />
                                        </Pagination.Link>
                                    )}
                                    
                                    {currentPage === totalPages ? (
                                        <Pagination.Link className="opacity-50 cursor-not-allowed">
                                            <Lucide icon="ChevronsRight" className="w-4 h-4" />
                                        </Pagination.Link>
                                    ) : (
                                        <Pagination.Link onClick={() => handlePageChange(totalPages)}>
                                            <Lucide icon="ChevronsRight" className="w-4 h-4" />
                                        </Pagination.Link>
                                    )}
                                </Pagination>
                                <FormSelect 
                                    className="sm:w-20 rounded-[0.5rem] shadow-none"
                                    value={perPage}
                                    onChange={(e) => {
                                        setPerPage(parseInt(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value="10">10</option>
                                    <option value="25">25</option>
                                    <option value="35">35</option>
                                    <option value="50">50</option>
                                </FormSelect>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Modal de detalle del vehículo */}
            <VehicleModalClient
                show={showDetailModal}
                setShow={setShowDetailModal}
                vehicle={selectedVehicleForDetail}
            />

            {/* Modal para crear solicitud de vehículo */}
            <VehicleRequest 
                show={showRequestModal}
                setShow={setShowRequestModal}
                vehicle={selectedVehicleForRequest}
            />
        </div>
    );
}

export default Index;
