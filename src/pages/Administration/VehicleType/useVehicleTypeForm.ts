import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type VehicleTypeFormData = {
    name: string;
};

export const useVehicleTypeForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'vehicleType' });

    const validationSchema = yup.object({
        name: yup
            .string()
            .required("El nombre es requerido")
            .min(2, "Mínimo 2 caracteres")
            .max(100, "Máximo 100 caracteres"),
    });

    const handleSubmit = async (data: VehicleTypeFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            let response;
            if (isEdit && entityId) {
                // EDICIÓN
                response = await api.put(`/admin/vehicle-types/${entityId}`, data);
                events.notify.success('Tipo de vehículo actualizado exitosamente');
                events.crud.updated(response.data);
            } else {
                // CREACIÓN
                response = await api.post('/admin/vehicle-types', data);
                events.notify.success('Tipo de vehículo creado exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar tipo de vehículo';
            events.notify.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        validationSchema,
        handleSubmit,
        isLoading
    };
};
