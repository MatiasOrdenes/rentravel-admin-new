import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type CityFormData = {
    name: string;
    regionId?: number;
    countryId?: number; // solo para el form, no se envía al backend
};

export const useCityForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'city' });

    const validationSchema = yup.object({
        countryId: yup
            .number()
            .transform((value, originalValue) => {
                if (originalValue === "" || isNaN(originalValue)) return undefined;
                return Number(originalValue);
            })
            .required("El país es requerido")
            .positive("Debe seleccionar un país válido"),
        regionId: yup
            .number()
            .transform((value, originalValue) => {
                if (originalValue === "" || isNaN(originalValue)) return undefined;
                return Number(originalValue);
            })
            .required("La región es requerida")
            .positive("Debe seleccionar una región válida"),
        name: yup
            .string()
            .required("El nombre es requerido")
            .min(2, "Mínimo 2 caracteres")
            .max(100, "Máximo 100 caracteres"),
    });

    const handleSubmit = async (data: CityFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            // Solo enviamos name y regionId al backend
            const cleanData = {
                name: data.name,
                regionId: Number(data.regionId)
            };

            let response;
            if (isEdit && entityId) {
                response = await api.put(`/admin/cities/${entityId}`, cleanData);
                events.notify.success('Ciudad actualizada exitosamente');
                events.crud.updated(response.data);
            } else {
                response = await api.post('/admin/cities', cleanData);
                events.notify.success('Ciudad creada exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar ciudad';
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
