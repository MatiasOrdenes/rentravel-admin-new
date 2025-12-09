import {Dialog} from "@/components/Base/Headless";
import React, {useEffect, useRef, useState} from "react";
import Dropzone, { DropzoneElement } from "@/components/Base/Dropzone";
import api from "@/utils/axios";
import type {DocumentRequirement, Vehicle, VehicleType, City, ExtraItem} from "@/types/entities"
import FormLabel from "@/components/Base/Form/FormLabel";
import FormInput from "@/components/Base/Form/FormInput";
import FormHelp from "@/components/Base/Form/FormHelp";
import {FormSelect, FormCheck} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useVehicleForm } from "./useVehicleForm";
import { createVehicle, updateVehicle, createVehicleImage, createVehicleDocument } from "@/services/vehicleService";
import { getVehicleTypes, getCities } from "@/services/commonService";
import LoadingIcon from "@/components/Base/LoadingIcon";
import ExtraItemForm from "@/components/ExtraItemForm";
import { getExtraItemsByVehicle, createManyExtraItems } from "@/services/extraItemService";

type DocumentFile = {
    documentRequirementId: number;
    file: File | null;
    preview: string | null;
};

type NewVehicleFormProps = {
    showModal : boolean;
    setShowModal : (show : boolean) => void;
    vehicle?: Vehicle | null;
}

function NewVehicleForm({showModal, setShowModal, vehicle} : NewVehicleFormProps) {
    const [documentos, setDocumentos] = useState<DocumentRequirement[]>([]);
    const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [imagesReady, setImagesReady] = useState(false);
    const [documentFiles, setDocumentFiles] = useState<DocumentFile[]>([]);
    const [extraItems, setExtraItems] = useState<Omit<ExtraItem, 'id' | 'vehicleId' | 'createdAt' | 'updatedAt'>[]>([]);
    const dropzoneRef = useRef<DropzoneElement>();

    const { register, handleSubmit, formState: { errors }, reset } = useVehicleForm();
    
    const isEditing = !!vehicle;

    useEffect(() => {
        if (showModal) {
            loadFormData();
            if (vehicle) {
                // Resetear el formulario con los datos del vehículo
                reset({
                    nombre: vehicle.nombre,
                    vehicleTypeId: vehicle.vehicleTypeId,
                    registerNumber: vehicle.registerNumber,
                    cityId: vehicle.cityId || undefined,
                    basePrice: vehicle.basePrice || undefined,
                    warranty: vehicle.warranty || undefined,
                    seats: vehicle.seats || undefined,
                    isActive: vehicle.isActive,
                });
                
                // Load existing extra items
                getExtraItemsByVehicle(vehicle.id)
                    .then(items => {
                        const formattedItems = items.map(item => ({
                            name: item.name,
                            type: item.type,
                            value: item.value,
                            amount: item.amount,
                            description: item.description,
                            isActive: item.isActive
                        }));
                        setExtraItems(formattedItems);
                    })
                    .catch(error => {
                        console.error('Error loading extra items:', error);
                        setExtraItems([]);
                    });
            } else {
                // Reset para crear nuevo
                reset({
                    nombre: '',
                    vehicleTypeId: 0,
                    registerNumber: '',
                    cityId: undefined,
                    basePrice: undefined,
                    warranty: undefined,
                    seats: undefined,
                    isActive: true,
                });
                setExtraItems([]);
            }
        }
    }, [showModal, vehicle, reset]);

    const loadFormData = async () => {
        try {
            setLoading(true);
            const [typesData, citiesData, docsData] = await Promise.all([
                getVehicleTypes(),
                getCities(),
                api.get("/admin/document-requirements/applicable-to/vehicle")
            ]);
            
            setVehicleTypes(Array.isArray(typesData) ? typesData : []);
            setCities(Array.isArray(citiesData) ? citiesData : []);
            const docs = Array.isArray(docsData.data) ? docsData.data : [];
            console.log('Documentos cargados:', docs);
            setDocumentos(docs);
            
            // Inicializar el estado de documentFiles con los documentos requeridos
            const initialDocFiles = docs.map((doc: DocumentRequirement) => ({
                documentRequirementId: doc.id,
                file: null,
                preview: null
            }));
            console.log('DocumentFiles inicializados:', initialDocFiles);
            setDocumentFiles(initialDocFiles);
        } catch (error) {
            console.error('Error al cargar datos del formulario:', error);
            // Asegurar que los estados sean arrays incluso en caso de error
            setVehicleTypes([]);
            setCities([]);
            setDocumentos([]);
            setDocumentFiles([]);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data: any) => {
        try {
            setSubmitting(true);
            
            let savedVehicle: Vehicle;
            if (isEditing) {
                savedVehicle = await updateVehicle(vehicle.id, data);
            } else {
                savedVehicle = await createVehicle(data);
            }
            
            // Subir imágenes del dropzone si hay alguna
            const dropzone = dropzoneRef.current;
            if (dropzone && dropzone.dropzone) {
                const files = dropzone.dropzone.getAcceptedFiles();
                
                for (let i = 0; i < files.length; i++) {
                    const file = files[i];
                    const base64 = await convertToBase64(file);
                    
                    // La primera imagen será la seleccionada por defecto
                    await createVehicleImage(savedVehicle.id, {
                        image: base64 as string,
                        isSelected: i === 0
                    });
                }
            }
            
            // Subir documentos si hay alguno
            for (const docFile of documentFiles) {
                if (docFile.file) {
                    const base64 = await convertToBase64(docFile.file);
                    await createVehicleDocument(savedVehicle.id, {
                        documentRequirementId: docFile.documentRequirementId,
                        image: base64 as string
                    });
                }
            }
            
            // Save extra items
            if (extraItems && extraItems.length > 0) {
                try {
                    await createManyExtraItems(savedVehicle.id, extraItems);
                } catch (error) {
                    console.error('Error saving extra items:', error);
                    // Continue even if extras fail - vehicle is already saved
                }
            }
            
            setShowModal(false);
            reset();
            if (dropzone && dropzone.dropzone) {
                dropzone.dropzone.removeAllFiles();
            }
        } catch (error: any) {
            console.error('Error al guardar vehículo:', error);
            alert(error.response?.data?.message || 'Error al guardar el vehículo');
        } finally {
            setSubmitting(false);
        }
    };

    const convertToBase64 = (file: File): Promise<string | ArrayBuffer | null> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    const handleClose = () => {
        setShowModal(false);
        reset();
        setImagesReady(false);
        setDocumentFiles([]);
        // Limpiar archivos del dropzone
        if (dropzoneRef.current && dropzoneRef.current.dropzone) {
            dropzoneRef.current.dropzone.removeAllFiles();
        }
    };

    const handleDocumentFileChange = (documentRequirementId: number, file: File | null) => {
        setDocumentFiles(prev => prev.map(doc => 
            doc.documentRequirementId === documentRequirementId 
                ? { ...doc, file, preview: file ? URL.createObjectURL(file) : null }
                : doc
        ));
    };

    return (
        <>
            <Dialog
                size="xl"
                open={showModal}
                onClose={handleClose}
            >
                <Dialog.Panel className="">
                    <Dialog.Title>
                        <h2 className="text-xl font-bold">
                            {isEditing ? 'Editar Vehículo' : 'Agregar Nuevo Vehículo'}
                        </h2>
                    </Dialog.Title>

                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <LoadingIcon icon="puff" className="w-8 h-8" />
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid grid-cols-12 gap-4 p-4">
                                {/* Izquierda: Formulario de datos del vehículo */}
                                <div className="col-span-12 md:col-span-6 p-4 lg:p-10">
                                    <h2 className="text-xl font-bold mb-4">Datos del Vehículo</h2>
                            
                                    <div className="mt-3">
                                        <FormLabel htmlFor="vehicle-name">Nombre del Vehículo *</FormLabel>
                                        <FormInput 
                                    {...register('nombre')}
                                    id="vehicle-name" 
                                    type="text" 
                                    placeholder="Ej: Toyota Corolla 2020"
                                    className={errors.nombre ? 'border-red-500' : ''}
                                />
                                {errors.nombre && (
                                    <div className="text-red-500 text-sm mt-1">{errors.nombre.message}</div>
                                )}
                                <FormHelp>
                                    Ingresa el nombre o descripción del vehículo
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-type">Tipo de Vehículo *</FormLabel>
                                <FormSelect 
                                    {...register('vehicleTypeId', { valueAsNumber: true })}
                                    id="vehicle-type" 
                                    className={`mt-2 ${errors.vehicleTypeId ? 'border-red-500' : ''}`}
                                >
                                    <option value="">Selecciona un tipo</option>
                                    {vehicleTypes.map(type => (
                                        <option key={type.id} value={type.id}>
                                            {type.name}
                                        </option>
                                    ))}
                                </FormSelect>
                                {errors.vehicleTypeId && (
                                    <div className="text-red-500 text-sm mt-1">{errors.vehicleTypeId.message}</div>
                                )}
                                <FormHelp>
                                    Selecciona el tipo de vehículo
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-plate">Patente *</FormLabel>
                                <FormInput 
                                    {...register('registerNumber')}
                                    id="vehicle-plate" 
                                    type="text" 
                                    placeholder="ABCD-12"
                                    className={errors.registerNumber ? 'border-red-500' : ''}
                                    style={{ textTransform: 'uppercase' }}
                                />
                                {errors.registerNumber && (
                                    <div className="text-red-500 text-sm mt-1">{errors.registerNumber.message}</div>
                                )}
                                <FormHelp>
                                    Formato chileno: ABCD-12 o AA-BB-99
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-city">Ciudad</FormLabel>
                                <FormSelect 
                                    {...register('cityId', { valueAsNumber: true })}
                                    id="vehicle-city" 
                                    className="mt-2"
                                >
                                    <option value="">Selecciona una ciudad</option>
                                    {cities.map(city => (
                                        <option key={city.id} value={city.id}>
                                            {city.name}
                                        </option>
                                    ))}
                                </FormSelect>
                                <FormHelp>
                                    Ciudad donde se encuentra el vehículo
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-price">Precio Base (CLP)</FormLabel>
                                <FormInput 
                                    {...register('basePrice', { valueAsNumber: true })}
                                    id="vehicle-price" 
                                    type="number" 
                                    placeholder="35000"
                                    className={errors.basePrice ? 'border-red-500' : ''}
                                />
                                {errors.basePrice && (
                                    <div className="text-red-500 text-sm mt-1">{errors.basePrice.message}</div>
                                )}
                                <FormHelp>
                                    Precio diario de arriendo en pesos chilenos
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-warranty">Garantía (CLP)</FormLabel>
                                <FormInput 
                                    {...register('warranty', { valueAsNumber: true })}
                                    id="vehicle-warranty" 
                                    type="number" 
                                    placeholder="300000"
                                    className={errors.warranty ? 'border-red-500' : ''}
                                />
                                {errors.warranty && (
                                    <div className="text-red-500 text-sm mt-1">{errors.warranty.message}</div>
                                )}
                                <FormHelp>
                                    Monto de garantía requerido para arrendar el vehículo
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormLabel htmlFor="vehicle-seats">Cantidad de Pasajeros</FormLabel>
                                <FormInput 
                                    {...register('seats', { valueAsNumber: true })}
                                    id="vehicle-seats" 
                                    type="number" 
                                    placeholder="4"
                                    min="1"
                                    max="50"
                                    className={errors.seats ? 'border-red-500' : ''}
                                />
                                {errors.seats && (
                                    <div className="text-red-500 text-sm mt-1">{errors.seats.message}</div>
                                )}
                                <FormHelp>
                                    Número de pasajeros que puede transportar el vehículo
                                </FormHelp>
                            </div>

                            <div className="mt-3">
                                <FormCheck>
                                    <FormCheck.Input
                                        {...register('isActive')}
                                        id="vehicle-active"
                                        type="checkbox"
                                    />
                                    <FormCheck.Label htmlFor="vehicle-active">
                                        Vehículo activo (visible para arrendar)
                                    </FormCheck.Label>
                                </FormCheck>
                            </div>

                            {/* Extra Items Section */}
                            <div className="mt-6 pt-6 border-t">
                                <h3 className="text-lg font-semibold mb-4">Artículos Extras</h3>
                                <ExtraItemForm 
                                    extraItems={extraItems}
                                    onChange={setExtraItems}
                                />
                            </div>
                        </div>
                        
                        {/* Derecha: Dropzone arriba, tabla abajo */}
                        <div className="col-span-12 md:col-span-6 p-4 lg:p-10">
                            {/* Dropzone arriba */}
                            <div className="flex-1 flex flex-col justify-center items-center mb-4">
                                <h2 className="text-xl font-bold mb-4">Imágenes del Vehículo</h2>
                                <Dropzone 
                                    getRef={(el)=> {
                                        dropzoneRef.current = el;
                                        if (el && el.dropzone) {
                                            el.dropzone.on('addedfile', () => {
                                                const files = el.dropzone.getAcceptedFiles();
                                                setImagesReady(files.length > 0);
                                            });
                                            el.dropzone.on('removedfile', () => {
                                                const files = el.dropzone.getAcceptedFiles();
                                                setImagesReady(files.length > 0);
                                            });
                                        }
                                    }}
                                    options={{
                                        url: "#",
                                        thumbnailWidth: 150,
                                        maxFilesize: 5,
                                        maxFiles: 5,
                                        acceptedFiles: "image/*",
                                        autoProcessQueue: false,
                                        addRemoveLinks: true,
                                        dictRemoveFile: "Eliminar",
                                        dictCancelUpload: "Cancelar",
                                        dictDefaultMessage: "Arrastra imágenes aquí o haz clic para seleccionar",
                                    }}
                                    className="dropzone"
                                >
                                    <div className="text-lg font-medium">
                                        Arrastra imágenes aquí o haz clic para seleccionar
                                    </div>
                                    <div className="text-gray-600">
                                        Puedes subir hasta 5 imágenes (máx. 5MB cada una)
                                    </div>
                                </Dropzone>
                                {imagesReady && (
                                    <div className="mt-3 flex items-center gap-2 text-green-600 font-medium">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                                        </svg>
                                        <span>Imágenes listas para subir</span>
                                    </div>
                                )}
                                <div className="mt-2 text-sm text-gray-500">
                                    Las imágenes se subirán cuando hagas clic en "Guardar"
                                </div>
                            </div>
                            
                            {/* Tabla de documentos abajo */}
                            <div className="flex-1 flex flex-col mt-8">
                                <h2 className="text-xl font-bold mb-4">Documentos Requeridos</h2>
                                {documentFiles.length === 0 ? (
                                    <div className="text-center text-gray-500 py-8 border-2 border-dashed rounded-lg">
                                        <p>No hay documentos requeridos configurados</p>
                                    </div>
                                ) : (
                                    <div className="w-full space-y-4">
                                        {documentFiles.map((docFile) => {
                                            const doc = documentos.find(d => d.id === docFile.documentRequirementId);
                                            if (!doc) return null;
                                            
                                            return (
                                                <div key={doc.id} className="border rounded-lg p-4">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h3 className="font-semibold text-sm">{doc.name}</h3>
                                                        {docFile.file && (
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDocumentFileChange(doc.id, null)}
                                                                className="text-red-500 hover:text-red-700 text-xs"
                                                            >
                                                                Eliminar
                                                            </button>
                                                        )}
                                                    </div>
                                                    
                                                    {docFile.preview ? (
                                                        <div className="relative">
                                                            {docFile.file?.type === 'application/pdf' ? (
                                                                <div className="w-full h-32 flex items-center justify-center bg-slate-50 rounded border">
                                                                    <div className="text-center">
                                                                        <Lucide icon="FileText" className="w-12 h-12 mx-auto text-red-500 mb-2" />
                                                                        <p className="text-sm text-slate-600">{docFile.file.name}</p>
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <img 
                                                                    src={docFile.preview} 
                                                                    alt={doc.name}
                                                                    className="w-full h-32 object-cover rounded border"
                                                                />
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <label className="block">
                                                            <input
                                                                type="file"
                                                                accept="image/*,application/pdf"
                                                                className="hidden"
                                                                onChange={(e) => {
                                                                    const file = e.target.files?.[0] || null;
                                                                    handleDocumentFileChange(doc.id, file);
                                                                }}
                                                            />
                                                            <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-slate-50 transition-colors">
                                                                <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                                </svg>
                                                                <p className="text-sm text-gray-600">Haz clic para seleccionar imagen o PDF</p>
                                                            </div>
                                                        </label>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <Dialog.Footer className="mt-4">
                        <Button 
                            type="button"
                            variant="outline-secondary" 
                            className="w-24 mr-2"
                            onClick={handleClose}
                            disabled={submitting}
                        >
                            Cancelar
                        </Button>
                        <Button 
                            type="submit"
                            variant="primary" 
                            className="w-24"
                            disabled={submitting}
                        >
                            {submitting ? <LoadingIcon icon="oval" className="w-4 h-4" /> : 'Guardar'}
                        </Button>
                    </Dialog.Footer>
                </form>
            )}
            </Dialog.Panel>
        </Dialog>
        </>
    );
}
export default NewVehicleForm;