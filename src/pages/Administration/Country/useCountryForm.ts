import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type CountryFormData = {
    name: string;
};

export const useCountryForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'country' });

    const validationSchema = yup.object({
        name: yup
            .string()
            .required("El nombre es requerido")
            .min(2, "Mínimo 2 caracteres")
            .max(100, "Máximo 100 caracteres"),
    });

    const handleSubmit = async (data: CountryFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            const cleanData: CountryFormData = {
                name: data.name
            };

            let response;
            if (isEdit && entityId) {
                response = await api.put(`/admin/countries/${entityId}`, cleanData);
                events.notify.success('País actualizado exitosamente');
                events.crud.updated(response.data);
            } else {
                response = await api.post('/admin/countries', cleanData);
                events.notify.success('País creado exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar país';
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
