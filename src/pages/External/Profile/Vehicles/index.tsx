import React, { useState, useEffect } from 'react';
import Lucide from '@/components/Base/Lucide';
import Button from '@/components/Base/Button';
import NewVehicleForm from "@/pages/External/Profile/Vehicles/NewVehicleForm";
import VehicleScheduleCalendar from "@/pages/External/Profile/Vehicles/VehicleScheduleCalendar";
import Table from '@/components/Base/Table';
import { getMyVehicles, deleteVehicle, getVehicleDocuments } from '@/services/vehicleService';
import type { Vehicle, VehicleImage, VehicleDocument } from '@/types/entities';
import LoadingIcon from '@/components/Base/LoadingIcon';
import { FormInput } from '@/components/Base/Form';
import { Dialog } from '@/components/Base/Headless';
import SimpleDropdown from "@/components/SimpleDropdown";
import VehicleModalAssociate from "@/pages/External/Vehicle/Detail/Associate";

function VehiclesList() {
    const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');
    const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
    const [showImageModal, setShowImageModal] = useState(false);
    const [selectedImages, setSelectedImages] = useState<VehicleImage[]>([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showDocumentsModal, setShowDocumentsModal] = useState(false);
    const [selectedVehicleDocuments, setSelectedVehicleDocuments] = useState<VehicleDocument[]>([]);
    const [loadingDocuments, setLoadingDocuments] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [selectedVehicleForSchedule, setSelectedVehicleForSchedule] = useState<Vehicle | null>(null);
    const [searchInput, setSearchInput] = useState('');
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedVehicleForDetail, setSelectedVehicleForDetail] = useState<Vehicle | null>(null);

    const perPage = 10;

    const loadVehicles = async () => {
        try {
            setLoading(true);
            const response = await getMyVehicles({ page, perPage, search });
            setVehicles(response.items || []);
            setTotalPages(response.totalPages || 1);
        } catch (error) {
            console.error('Error al cargar vehículos:', error);
            setVehicles([]);
        } finally {
            setLoading(false);
        }
    };

    // Debounce para el buscador
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput);
            setPage(1); // Resetear a la primera página al buscar
        }, 500);

        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        loadVehicles();
    }, [page, search]);

    const handleDelete = async (id: number) => {
        if (!confirm('¿Estás seguro de eliminar este vehículo?')) return;

        try {
            await deleteVehicle(id);
            loadVehicles();
        } catch (error) {
            console.error('Error al eliminar vehículo:', error);
            alert('Error al eliminar el vehículo');
        }
    };

    const handleEdit = (vehicle: Vehicle) => {
        setEditingVehicle(vehicle);
        setShowAddVehicleModal(true);
    };

    const handleCloseModal = () => {
        setShowAddVehicleModal(false);
        setEditingVehicle(null);
        loadVehicles();
    };

    const handleShowImage = (vehicle: Vehicle) => {
        if (vehicle.images && vehicle.images.length > 0) {
            setSelectedImages(vehicle.images);
            // Empezar con la imagen seleccionada o la primera
            const selectedIndex = vehicle.images.findIndex(img => img.isSelected);
            setCurrentImageIndex(selectedIndex >= 0 ? selectedIndex : 0);
            setShowImageModal(true);
        }
    };

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % selectedImages.length);
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + selectedImages.length) % selectedImages.length);
    };

    const handleShowDocuments = async (vehicle: Vehicle) => {
        try {
            setLoadingDocuments(true);
            const documents = await getVehicleDocuments(vehicle.id);
            setSelectedVehicleDocuments(documents);
            setShowDocumentsModal(true);
        } catch (error) {
            console.error('Error al cargar documentos:', error);
            alert('Error al cargar los documentos del vehículo');
        } finally {
            setLoadingDocuments(false);
        }
    };

    const hasDocuments = (vehicle: Vehicle) => {
        return vehicle.documents && vehicle.documents.length > 0;
    };

    const handleShowSchedule = (vehicle: Vehicle) => {
        setSelectedVehicleForSchedule(vehicle);
        setShowScheduleModal(true);
    };

    const handleShowDetail = (vehicle: Vehicle) => {
        setSelectedVehicleForDetail(vehicle);
        setShowDetailModal(true);
    };

    const hasImage = (vehicle: Vehicle) => {
        return vehicle.images && vehicle.images.length > 0;
    };

    return (
        <>
            <div className="w-full box">
                {/* Top Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 mt-2 relative">
                    <h1 className="text-2xl font-bold mx-2">Mis Vehículos</h1>
                    <div className="flex gap-2 w-full sm:w-auto mr-2 mt-2">
                        <FormInput
                            type="text"
                            placeholder="Buscar vehículo..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className="w-full sm:w-64"
                        />
                        <Button
                            variant="primary"
                            onClick={() => setShowAddVehicleModal(true)}
                        >
                            <Lucide icon="Plus" className="w-4 h-4 mr-2 " />
                            Agregar
                        </Button>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <LoadingIcon icon="puff" className="w-8 h-8" />
                    </div>
                )}

                {/* Empty State */}
                {!loading && vehicles.length === 0 && (
                    <div className="text-center py-20">
                        <Lucide icon="Car" className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                        <h3 className="text-lg font-medium mb-2">No tienes vehículos registrados</h3>
                        <p className="text-slate-500 mb-4">Comienza agregando tu primer vehículo para ofrecer en renta</p>
                        <Button
                            variant="primary"
                            onClick={() => setShowAddVehicleModal(true)}
                        >
                            <Lucide icon="Plus" className="w-4 h-4 mr-2" />
                            Agregar mi primer vehículo
                        </Button>
                    </div>
                )}

                {/* Vehicles Table */}
                {!loading && vehicles.length > 0 && (
                    <>
                        <div className=" overflow-x-auto">
                            <div>
                                <Table className="border">
                                    <Table.Thead>
                                        <Table.Tr>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Nombre</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Patente</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Tipo</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Ciudad</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Precio Base</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Asientos</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Estado</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Documentos</Table.Th>
                                            <Table.Th className="w-5 py-4  font-medium  bg-slate-50 border-slate-200/60 text-slate-500 dark:bg-darkmode-400">Opciones</Table.Th>
                                        </Table.Tr>
                                    </Table.Thead>
                                    <Table.Tbody>
                                        {vehicles.map((vehicle) => (
                                            <Table.Tr key={vehicle.id}>
                                                <Table.Td className="font-medium py-4 border-dashed dark:bg-darkmode-600">{vehicle.nombre}</Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">{vehicle.registerNumber}</Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">{vehicle.vehicleType?.name || '-'}</Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">{vehicle.city?.name || '-'}</Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                                    {vehicle.basePrice
                                                        ? new Intl.NumberFormat('es-CL', {
                                                            style: 'currency',
                                                            currency: 'CLP',
                                                            minimumFractionDigits: 0,
                                                            maximumFractionDigits: 0
                                                        }).format(vehicle.basePrice)
                                                        : '-'}
                                                </Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600 text-center">
                                                    {vehicle.seats ? (
                                                        <div className="flex items-center justify-center gap-1">
                                                            <Lucide icon="Users" className="w-4 h-4 text-slate-500" />
                                                            <span>{vehicle.seats}</span>
                                                        </div>
                                                    ) : '-'}
                                                </Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${vehicle.isActive
                                                        ? 'bg-success/20 text-success'
                                                        : 'bg-slate-200 text-slate-600'
                                                        }`}>
                                                        {vehicle.isActive ? 'Activo' : 'Inactivo'}
                                                    </span>
                                                </Table.Td>
                                                <Table.Td className="py-4 border-dashed dark:bg-darkmode-600">
                                                    <div className={"flex gap-2"}>
                                                        <button
                                                            onClick={() => handleShowDocuments(vehicle)}
                                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${hasDocuments(vehicle)
                                                                ? 'bg-primary/20 hover:bg-primary/30 cursor-pointer'
                                                                : 'bg-slate-200 cursor-default'
                                                            }`}
                                                            disabled={loadingDocuments}
                                                        >
                                                            <Lucide
                                                                icon="FileText"
                                                                className={`w-5 h-5 ${hasDocuments(vehicle) ? 'text-primary' : 'text-slate-500'
                                                                }`}
                                                            />
                                                        </button>
                                                        <button
                                                            onClick={() => hasImage(vehicle) && handleShowImage(vehicle)}
                                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${hasImage(vehicle)
                                                                ? 'bg-success/20 hover:bg-success/30 cursor-pointer'
                                                                : 'bg-slate-200 cursor-default'
                                                            }`}
                                                            disabled={!hasImage(vehicle)}
                                                        >
                                                            <Lucide
                                                                icon="Car"
                                                                className={`w-5 h-5 ${hasImage(vehicle) ? 'text-success' : 'text-slate-500'
                                                                }`}
                                                            />
                                                        </button>
                                                    </div>
                                                </Table.Td>

                                                <Table.Td className="relative py-4 border-dashed dark:bg-darkmode-600">
                                                    <SimpleDropdown actions={[
                                                        {
                                                            label : "Detalles",
                                                            onClick : () => handleShowDetail(vehicle),
                                                            disabled : false,
                                                            icon : "Eye"
                                                        },
                                                        {
                                                            label : "Editar",
                                                            onClick : () => handleEdit(vehicle),
                                                            disabled : false,
                                                            icon : "Pencil"
                                                        },
                                                        {
                                                            label : "Eliminar",
                                                            onClick : () => handleDelete(vehicle.id),
                                                            disabled : false,
                                                            icon : "Trash"
                                                        },
                                                        {
                                                            label : "Disponibilidad",
                                                            onClick : () => handleShowSchedule(vehicle),
                                                            disabled : false,
                                                            icon : "Calendar"
                                                        }
                                                    ]} />
                                                </Table.Td>
                                            </Table.Tr>
                                        ))}
                                    </Table.Tbody>
                                </Table>
                            </div>
                        </div>
                        {/* Pagination */}
                        {totalPages > 1 ? (
                            <div className="flex justify-center gap-2 mt-3">
                                <Button
                                    variant="outline-secondary"
                                    disabled={page === 1}
                                    onClick={() => setPage(p => p - 1)}
                                >
                                    <Lucide icon="ChevronLeft" className="w-4 h-4" />
                                </Button>
                                <span className="px-4 py-2">
                                    Página {page} de {totalPages}
                                </span>
                                <Button
                                    variant="outline-secondary"
                                    disabled={page === totalPages}
                                    onClick={() => setPage(p => p + 1)}
                                >
                                    <Lucide icon="ChevronRight" className="w-4 h-4" />
                                </Button>
                            </div>
                        ) : (<div className={"py-2"}></div>)}
                    </>
                )}
            </div>

            <NewVehicleForm
                showModal={showAddVehicleModal}
                setShowModal={handleCloseModal}
                vehicle={editingVehicle}
            />

            {/* Modal para mostrar imagen */}
            <Dialog
                open={showImageModal}
                onClose={() => setShowImageModal(false)}
                size="xl"
            >
                <Dialog.Panel className="!p-0 !bg-black">
                    <div className="relative bg-black">
                        {/* Botón cerrar */}
                        <button
                            onClick={() => setShowImageModal(false)}
                            className="absolute top-2 right-2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-slate-900/50 hover:bg-slate-900/70 text-white transition-colors"
                        >
                            <Lucide icon="X" className="w-5 h-5" />
                        </button>

                        {/* Imagen */}
                        <div className="flex items-center justify-center bg-black min-h-[400px]">
                            {selectedImages.length > 0 && (
                                <img
                                    src={selectedImages[currentImageIndex].image}
                                    alt="Imagen del vehículo"
                                    className="max-w-full max-h-[600px] object-contain"
                                />
                            )}
                        </div>

                        {/* Controles de navegación */}
                        {selectedImages.length > 1 && (
                            <>
                                {/* Botón anterior */}
                                <button
                                    onClick={handlePrevImage}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/40 hover:bg-slate-700/50 text-white transition-all hover:scale-110"
                                >
                                    <Lucide icon="ChevronLeft" className="w-8 h-8" />
                                </button>

                                {/* Botón siguiente */}
                                <button
                                    onClick={handleNextImage}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/40 hover:bg-slate-700/50 text-white transition-all hover:scale-110"
                                >
                                    <Lucide icon="ChevronRight" className="w-8 h-8" />
                                </button>

                                {/* Contador de imágenes */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/70 text-white text-sm">
                                    {currentImageIndex + 1} / {selectedImages.length}
                                </div>
                            </>
                        )}
                    </div>
                </Dialog.Panel>
            </Dialog>

            {/* Modal para mostrar documentos */}
            <Dialog
                open={showDocumentsModal}
                onClose={() => setShowDocumentsModal(false)}
                size="lg"
            >
                <Dialog.Panel>
                    <Dialog.Title>
                        <h2 className="text-xl font-bold">Documentos del Vehículo</h2>
                    </Dialog.Title>
                    <Dialog.Description className="py-5">
                        {loadingDocuments ? (
                            <div className="flex justify-center py-10">
                                <LoadingIcon icon="puff" className="w-8 h-8" />
                            </div>
                        ) : selectedVehicleDocuments.length === 0 ? (
                            <div className="text-center py-10">
                                <Lucide icon="FileX" className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                                <p className="text-slate-500">Este vehículo no tiene documentos cargados</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4">
                                {selectedVehicleDocuments.map((doc) => (
                                    <div key={doc.id} className="border rounded-lg p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="font-semibold text-sm mb-1">
                                                    {doc.documentRequirement?.name || 'Documento'}
                                                </h3>
                                                <p className="text-xs text-slate-500">
                                                    Subido el {new Date(doc.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <a
                                                href={doc.image}
                                                download={`${doc.documentRequirement?.name || 'documento'}.${doc.image.startsWith('data:application/pdf') ? 'pdf' : 'jpg'}`}
                                                className="px-3 py-1 bg-primary hover:bg-primary/90 text-white text-xs rounded transition-colors flex items-center gap-1"
                                            >
                                                <Lucide icon="Download" className="w-3 h-3" />
                                                Descargar
                                            </a>
                                        </div>
                                        <div className="relative">
                                            {doc.image.startsWith('data:application/pdf') ? (
                                                <div className="w-full h-64 flex items-center justify-center bg-slate-50 rounded border">
                                                    <div className="text-center">
                                                        <Lucide icon="FileText" className="w-16 h-16 mx-auto text-red-500 mb-3" />
                                                        <p className="text-sm font-medium text-slate-700">Documento PDF</p>
                                                        <p className="text-xs text-slate-500 mt-1">{doc.documentRequirement?.name}</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <img
                                                    src={doc.image}
                                                    alt={doc.documentRequirement?.name || 'Documento'}
                                                    className="w-full h-64 object-contain bg-slate-50 rounded border"
                                                />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Dialog.Description>
                    <Dialog.Footer className="mt-4">
                        <Button
                            variant="outline-secondary"
                            onClick={() => setShowDocumentsModal(false)}
                        >
                            Cerrar
                        </Button>
                    </Dialog.Footer>
                </Dialog.Panel>
            </Dialog>

            {/* Modal de calendario de disponibilidad */}
            <VehicleScheduleCalendar
                vehicle={selectedVehicleForSchedule}
                showModal={showScheduleModal}
                setShowModal={setShowScheduleModal}
            />

            {/* Modal de detalle del vehículo */}
            <VehicleModalAssociate
                show={showDetailModal}
                setShow={setShowDetailModal}
                vehicle={selectedVehicleForDetail}
            />
        </>
    );
}

export default VehiclesList;
