import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type RegionFormData = {
    name: string;
    countryId?: number;
};

export const useRegionForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'region' });

    const validationSchema = yup.object({
        countryId: yup
            .number()
            .transform((value, originalValue) => {
                console.log('Transform countryId - value:', value, 'originalValue:', originalValue, 'isNaN:', isNaN(originalValue));
                if (originalValue === "" || isNaN(originalValue)) return undefined;
                return Number(originalValue);
            })
            .required("El país es requerido")
            .positive("Debe seleccionar un país válido"),
        name: yup
            .string()
            .required("El nombre es requerido")
            .min(2, "Mínimo 2 caracteres")
            .max(100, "Máximo 100 caracteres"),
    });

    const handleSubmit = async (data: RegionFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            console.log('Data recibida en handleSubmit:', data);
            const cleanData: RegionFormData = {
                name: data.name,
                countryId: Number(data.countryId)
            };
            console.log('Data limpia a enviar:', cleanData);

            let response;
            if (isEdit && entityId) {
                response = await api.put(`/admin/regions/${entityId}`, cleanData);
                events.notify.success('Región actualizada exitosamente');
                events.crud.updated(response.data);
            } else {
                response = await api.post('/admin/regions', cleanData);
                events.notify.success('Región creada exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            console.error('Error completo:', error);
            console.error('Response data:', error.response?.data);
            const message = error.response?.data?.message || 'Error al guardar región';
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
