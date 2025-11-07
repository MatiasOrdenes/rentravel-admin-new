import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type BrandFormData = {
    name: string;
    description?: string;
};

export const useBrandForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'brand' });

    const validationSchema = yup.object({
        name: yup.string().required('El nombre es requerido').min(2, 'Mínimo 2 caracteres').max(100, 'Máximo 100 caracteres'),
        description: yup.string().notRequired().max(500, 'Máximo 500 caracteres'),
    });

    const handleSubmit = async (data: BrandFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            // Limpiar datos: solo enviar campos del formulario
            const cleanData: BrandFormData = {
                name: data.name,
                description: data.description || undefined
            };

            let response;
            if (isEdit && entityId) {
                // EDICIÓN
                response = await api.put(`/admin/brands/${entityId}`, cleanData);
                events.notify.success('Marca actualizada exitosamente');
                events.crud.updated(response.data);
            } else {
                // CREACIÓN
                response = await api.post('/admin/brands', cleanData);
                events.notify.success('Marca creada exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar marca';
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
