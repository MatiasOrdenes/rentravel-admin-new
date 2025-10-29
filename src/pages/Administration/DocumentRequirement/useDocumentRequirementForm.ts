import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type DocumentRequirementFormData = {
    applicableTo: string;
    name: string;
    required: boolean;
    active: boolean;
};

export const useDocumentRequirementForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'documentRequirement' });

    const validationSchema = yup.object({
        applicableTo: yup
            .string()
            .required("El campo 'Aplicable a' es requerido")
            .min(1, "Mínimo 1 carácter")
            .max(100, "Máximo 100 caracteres"),
        name: yup
            .string()
            .required("El nombre es requerido")
            .min(1, "Mínimo 1 carácter")
            .max(200, "Máximo 200 caracteres"),
        required: yup
            .boolean()
            .required("Debe indicar si es obligatorio"),
        active: yup
            .boolean()
            .required("Debe indicar si está activo"),
    });

    const handleSubmit = async (data: DocumentRequirementFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            let response;
            if (isEdit && entityId) {
                response = await api.put(`/admin/document-requirements/${entityId}`, data);
                events.notify.success('Requisito de documento actualizado exitosamente');
                events.crud.updated(response.data);
            } else {
                response = await api.post('/admin/document-requirements', data);
                events.notify.success('Requisito de documento creado exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar requisito de documento';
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
