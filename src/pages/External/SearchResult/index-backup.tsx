import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchVehicles, SearchVehiclesParams } from '@/services/vehicleService';
import { getVehicleTypes } from '@/services/commonService';
import type { Vehicle, VehicleType } from '@/types/entities';
import DestinationSelector from '../../Landing/Sections/Sub/DestinationSelector';
import Lucide from "@/components/Base/Lucide";
import Pagination from "@/components/Base/Pagination";
import { FormSelect } from "@/components/Base/Form";
import { formatCurrency } from "@/utils/helper";
import Table from "@/components/Base/Table";
import LoadingIcon from '@/components/Base/LoadingIcon';

interface FilterState {
    priceRanges: string[];
    vehicleTypes: string[];
}

function Index() {
    const [searchParams] = useSearchParams();
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>([]);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // Filtros
    const [selectedType, setSelectedType] = useState<string>('');
    const [priceMin, setPriceMin] = useState<string>('');
    const [priceMax, setPriceMax] = useState<string>('');
    const [sortBy, setSortBy] = useState<string>('price_asc');

    useEffect(() => {
        loadVehicleTypes();
    }, []);

    useEffect(() => {
        performSearch();
    }, [searchParams, selectedType, priceMin, priceMax, sortBy, currentPage, perPage]);

    const loadVehicleTypes = async () => {
        try {
            const types = await getVehicleTypes();
            setVehicleTypes(Array.isArray(types) ? types : []);
        } catch (error) {
            console.error('Error al cargar tipos de vehículos:', error);
        }
    };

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
                sortBy: sortBy || undefined
            };

            if (selectedType) {
                params.vehicleTypeId = parseInt(selectedType);
            }
            if (priceMin) {
                params.priceMin = parseFloat(priceMin);
            }
            if (priceMax) {
                params.priceMax = parseFloat(priceMax);
            }

            const result = await searchVehicles(params);
            setVehicles(result.items);
            setTotalPages(result.totalPages);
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
        console.log('Filtros aplicados:', newFilters);
    };

    return (
        <div className="w-full bg-transparent">
            {/* DestinationSelector - buscador principal */}
            <DestinationSelector />

            <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-6 mb-10">
                {/* Sidebar de Filtros */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="box p-5 lg:sticky lg:top-4">
                        <h3 className="text-lg font-bold mb-4">Filtros</h3>

                        {/* Tipo de Vehículo */}
                        <div className="mb-4">
                            <FormLabel>Tipo de Vehículo</FormLabel>
                            <FormSelect
                                value={selectedType}
                                onChange={(e) => {
                                    setSelectedType(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="mt-2"
                            >
                                <option value="">Todos</option>
                                {vehicleTypes.map(type => (
                                    <option key={type.id} value={type.id}>
                                        {type.name}
                                    </option>
                                ))}
                            </FormSelect>
                        </div>

                        {/* Rango de Precio */}
                        <div className="mb-4">
                            <FormLabel>Precio Mínimo</FormLabel>
                            <FormInput
                                type="number"
                                placeholder="Ej: 20000"
                                value={priceMin}
                                onChange={(e) => {
                                    setPriceMin(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="mt-2"
                            />
                        </div>

                        <div className="mb-4">
                            <FormLabel>Precio Máximo</FormLabel>
                            <FormInput
                                type="number"
                                placeholder="Ej: 100000"
                                value={priceMax}
                                onChange={(e) => {
                                    setPriceMax(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="mt-2"
                            />
                        </div>

                        {/* Ordenamiento */}
                        <div className="mb-4">
                            <FormLabel>Ordenar por</FormLabel>
                            <FormSelect
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="mt-2"
                            >
                                <option value="price_asc">Precio: Menor a Mayor</option>
                                <option value="price_desc">Precio: Mayor a Menor</option>
                                <option value="newest">Más Recientes</option>
                            </FormSelect>
                        </div>

                        {/* Botón Limpiar Filtros */}
                        <Button
                            variant="outline-secondary"
                            className="w-full"
                            onClick={() => {
                                setSelectedType('');
                                setPriceMin('');
                                setPriceMax('');
                                setSortBy('price_asc');
                                setCurrentPage(1);
                            }}
                        >
                            <Lucide icon="X" className="w-4 h-4 mr-2" />
                            Limpiar Filtros
                        </Button>
                    </div>
                </div>

                {/* Resultados */}
                <div className="flex-1">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold">Resultados de Búsqueda</h1>
                        <p className="text-slate-600 mt-2">
                            {loading ? 'Buscando...' : `${vehicles.length} vehículos encontrados`}
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <LoadingIcon icon="oval" className="w-12 h-12" />
                        </div>
                    ) : vehicles.length === 0 ? (
                        <div className="box p-10 text-center">
                            <Lucide icon="SearchX" className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">No se encontraron vehículos</h3>
                            <p className="text-slate-600">
                                Intenta ajustar tus filtros o cambiar las fechas de búsqueda
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {vehicles.map(vehicle => (
                                    <div key={vehicle.id} className="box p-0 overflow-hidden hover:shadow-lg transition-shadow">
                                        {/* Imagen */}
                                        <div className="relative h-48 bg-slate-200">
                                            <img
                                                src={getVehicleMainImage(vehicle)}
                                                alt={vehicle.nombre}
                                                className="w-full h-full object-cover"
                                            />
                                            {vehicle.vehicleType && (
                                                <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                    {vehicle.vehicleType.name}
                                                </div>
                                            )}
                                        </div>

                                        {/* Contenido */}
                                        <div className="p-4">
                                            <h3 className="text-lg font-bold mb-2">{vehicle.nombre}</h3>
                                            
                                            <div className="flex items-center text-sm text-slate-600 mb-2">
                                                <Lucide icon="MapPin" className="w-4 h-4 mr-1" />
                                                {vehicle.city?.name || 'Ubicación no especificada'}
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <div className="text-2xl font-bold text-primary">
                                                    {formatPrice(vehicle.basePrice)}
                                                    <span className="text-sm text-slate-600 font-normal">/día</span>
                                                </div>
                                                <Button variant="primary" size="sm">
                                                    Ver Detalles
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Paginación */}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-2 mt-8">
                                    <Button
                                        variant="outline-secondary"
                                        disabled={currentPage === 1}
                                        onClick={() => handlePageChange(currentPage - 1)}
                                    >
                                        <Lucide icon="ChevronLeft" className="w-4 h-4" />
                                    </Button>

                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                        <Button
                                            key={page}
                                            variant={page === currentPage ? 'primary' : 'outline-secondary'}
                                            onClick={() => handlePageChange(page)}
                                        >
                                            {page}
                                        </Button>
                                    ))}

                                    <Button
                                        variant="outline-secondary"
                                        disabled={currentPage === totalPages}
                                        onClick={() => handlePageChange(currentPage + 1)}
                                    >
                                        <Lucide icon="ChevronRight" className="w-4 h-4" />
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
            </div>
        </div>
    );
}

export default Index;