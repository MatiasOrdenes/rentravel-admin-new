import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SearchFilters from '@/pages/SearchResults/components/SearchFilters';
import MockDestinationSelector from '../Landing/Sections/Sub/MockDestinationSelector';
import Lucide from "@/components/Base/Lucide";
import Pagination from "@/components/Base/Pagination";
import { FormSelect } from "@/components/Base/Form";
import Tippy from "@/components/Base/Tippy";
import vehicles from "@/fakers/vehicles";
import { formatCurrency } from "@/utils/helper";
import Table from "@/components/Base/Table";
import _ from "lodash";

// INTERFAZ AÑADIDA PARA CORREGIR EL ERROR DE TYPESCRIPT
interface Vehicle {
    image: string;
    name: string;
    price: number;
    passengers: number;
}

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
    // Obtener parámetros de búsqueda desde la navegación
    const searchParams = location.state || {};

    const handleFiltersChange = (newFilters: FilterState) => {
        setFilters(newFilters);
        console.log('Filtros aplicados:', newFilters);
    };

    return (
        <div className="container w-full bg-transparent mx-auto px-4 ">

            {/* DestinationSelector - mantiene su estilo original */}
            <MockDestinationSelector />

            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6 mt-5">

                {/* Sidebar de filtros - en móvil va arriba */}
                <div className="lg:col-span-1">
                    <SearchFilters onFiltersChange={handleFiltersChange} />
                </div>

                {/* Contenido de la Tabla - ESTRUCTURA CORREGIDA */}
                <div className="lg:col-span-3 flex flex-col box ">
                    {/* Contenedor de controles (ahora vacío pero estructuralmente correcto) */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-y-2">
                        {/* Aquí estaban los controles, ahora el div está correctamente cerrado */}
                    </div>

                    {/* La tabla en sí misma (ahora es hijo directo del contenedor principal) */}
                    <div className="overflow-auto xl:overflow-visible">
                        <Table className="border-b border-dashed border-slate-200/80">
                            <Table.Thead>
                                <Table.Tr >
                                    <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                        <div className="px-6 py-4 font-medium bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                            Imagen
                                        </div>
                                    </Table.Td>
                                    <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0 ">
                                        <div className="px-5 py-4 font-medium  bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                            Vehiculo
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
                                            Price
                                        </div>
                                    </Table.Td>
                                    <Table.Td className="px-0 py-0 [&_div]:first:border-l [&_div]:last:border-r [&_div]:first:rounded-l-md [&_div]:last:rounded-r-md border-b-0">
                                        <div className="px-5 py-4 font-medium text-center bg-slate-50 border-slate-200/80 text-slate-500 border-y dark:bg-darkmode-400">
                                            Garantia
                                        </div>
                                    </Table.Td>
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {_.take(vehicles.fakeVehicles(), 10).map(
                                    // TIPO AÑADIDO PARA CORREGIR ERROR DE TYPESCRIPT
                                    (faker: Vehicle, fakerKey) => (
                                        <Table.Tr
                                            key={fakerKey}
                                            className="[&_td]:last:border-b-0 [&_td]:first:pt-5"
                                        >
                                            <Table.Td className="py-3.5 border-dashed dark:bg-darkmode-600">
                                                <div className="flex items-center">
                                                    <div className="w-20 h-20 image-fit zoom-in">
                                                        <Tippy
                                                            as="img"
                                                            alt="Tailwise - Admin Dashboard Template"
                                                            className="rounded-full shadow-[0px_0px_0px_2px_#fff,_1px_1px_5px_rgba(0,0,0,0.32)] dark:shadow-[0px_0px_0px_2px_#3f4865,_1px_1px_5px_rgba(0,0,0,0.32)]"
                                                            src={faker.image}
                                                        />
                                                    </div>
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                                <div className="whitespace-nowrap">
                                                    <div className="flex items-center gap-2.5">
                                                        <a href="">{faker.name}</a>
                                                    </div>
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="py-4 text-center border-dashed dark:bg-darkmode-600">
                                                <div className="whitespace-nowrap">
                                                    {faker.passengers}
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="py-4 text-center border-dashed dark:bg-darkmode-600">
                                                <div className="flex items-center justify-center gap-x-4">
                                                    <a className="text-slate-500 hover:text-primary" href="#">
                                                        <Lucide icon="ZoomIn" className="w-5 h-5" />
                                                    </a>
                                                    <a className="text-slate-500 hover:text-primary" href="#">
                                                        <Lucide icon="CalendarClock" className="w-5 h-5" />
                                                    </a>
                                                </div>
                                            </Table.Td>

                                            <Table.Td className="py-4 text-right border-dashed dark:bg-darkmode-600">
                                                <div className="whitespace-nowrap">
                                                    ${formatCurrency(Math.floor(faker.price))}
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="py-4 text-center border-dashed dark:bg-darkmode-600">
                                                <div className="whitespace-nowrap">
                                                    ${formatCurrency(Math.floor(faker.price))}
                                                </div>
                                            </Table.Td>
                                        </Table.Tr>
                                    )
                                )}
                            </Table.Tbody>
                        </Table>
                    </div>

                    {/* Paginación (ahora es hijo directo del contenedor principal) */}
                    <div className="flex flex-col-reverse flex-wrap items-center flex-reverse gap-y-2 sm:flex-row">
                        <Pagination className="flex-1 w-full mr-auto sm:w-auto [&_a]:shadow-none">
                            <Pagination.Link>
                                <Lucide icon="ChevronsLeft" className="w-4 h-4" />
                            </Pagination.Link>
                            <Pagination.Link>
                                <Lucide icon="ChevronLeft" className="w-4 h-4" />
                            </Pagination.Link>
                            <Pagination.Link>...</Pagination.Link>
                            <Pagination.Link>1</Pagination.Link>
                            <Pagination.Link active>2</Pagination.Link>
                            <Pagination.Link>3</Pagination.Link>
                            <Pagination.Link>...</Pagination.Link>
                            <Pagination.Link>
                                <Lucide icon="ChevronRight" className="w-4 h-4" />
                            </Pagination.Link>
                            <Pagination.Link>
                                <Lucide icon="ChevronsRight" className="w-4 h-4" />
                            </Pagination.Link>
                        </Pagination>
                        <FormSelect className="sm:w-20 rounded-[0.5rem] shadow-none">
                            <option>10</option>
                            <option>25</option>
                            <option>35</option>
                            <option>50</option>
                        </FormSelect>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchResults;