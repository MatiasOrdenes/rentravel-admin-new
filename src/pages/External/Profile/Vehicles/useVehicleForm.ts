import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { Vehicle } from '@/types/entities';

export type VehicleFormData = {
    nombre: string;
    vehicleTypeId: number;
    registerNumber: string;
    cityId?: number | null;
    basePrice?: number | null;
    warranty?: number | null;
    seats?: number | null;
    isActive: boolean;
};

const vehicleSchema = yup.object({
    nombre: yup
        .string()
        .required('El nombre del vehículo es requerido')
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre no puede exceder 100 caracteres'),
    
    vehicleTypeId: yup
        .number()
        .required('El tipo de vehículo es requerido')
        .min(1, 'Debe seleccionar un tipo de vehículo')
        .transform((value) => (isNaN(value) ? undefined : value)),
    
    registerNumber: yup
        .string()
        .required('La patente es requerida')
        .matches(
            /^[A-Z]{2,4}[-\s]?\d{2,4}$/i,
            'Formato de patente inválido (ej: ABCD-12 o AA-BB-99)'
        )
        .max(50, 'La patente no puede exceder 50 caracteres'),
    
    cityId: yup
        .number()
        .optional()
        .transform((value) => (isNaN(value) ? undefined : value))
        .nullable(),
    
    basePrice: yup
        .number()
        .optional()
        .min(0, 'El precio no puede ser negativo')
        .max(10000000, 'El precio no puede exceder $10.000.000')
        .transform((value) => (isNaN(value) ? undefined : value))
        .nullable(),
    
    warranty: yup
        .number()
        .optional()
        .min(0, 'La garantía no puede ser negativa')
        .max(10000000, 'La garantía no puede exceder $10.000.000')
        .transform((value) => (isNaN(value) ? undefined : value))
        .nullable(),
    
    seats: yup
        .number()
        .optional()
        .min(1, 'Debe haber al menos 1 asiento')
        .max(50, 'No puede exceder 50 asientos')
        .transform((value) => (isNaN(value) ? undefined : value))
        .nullable(),
    
    isActive: yup
        .boolean()
        .default(true)
});

export const useVehicleForm = (vehicle?: Vehicle | null) => {
    const defaultValues: VehicleFormData = {
        nombre: vehicle?.nombre || '',
        vehicleTypeId: vehicle?.vehicleTypeId || 0,
        registerNumber: vehicle?.registerNumber || '',
        cityId: vehicle?.cityId || undefined,
        basePrice: vehicle?.basePrice || undefined,
        warranty: vehicle?.warranty || undefined,
        seats: vehicle?.seats || undefined,
        isActive: vehicle?.isActive ?? true,
    };

    return useForm<VehicleFormData>({
        resolver: yupResolver(vehicleSchema),
        defaultValues,
        mode: 'onSubmit',
    });
};
