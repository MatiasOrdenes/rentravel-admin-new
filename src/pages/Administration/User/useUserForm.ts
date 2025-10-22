import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type UserFormData = {
    firstName: string;
    lastName: string;
    email: string;
    password?: string; // Agregar ? para hacerlo opcional en el tipo
};

export const useUserForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'user' });

    const validationSchema = yup.object({
        firstName: yup.string().required('El nombre es requerido').min(2, 'Mínimo 2 caracteres'),
        lastName: yup.string().required('El apellido es requerido').min(2, 'Mínimo 2 caracteres'),
        email: yup.string().required('El email es requerido').email('Email inválido'),
        // Hacer la contraseña opcional en edición pero con el mismo rule que el backend (mínimo 8)
        // Transformar cadena vacía a undefined para que .notRequired() la ignore y no falle el min(8)
        password: yup
            .string()
            .transform((value) => (value === '' ? undefined : value))
            .notRequired()
            .min(8, "Mínimo 8 caracteres"),
    });

    const handleSubmit = async (data: UserFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            let response;
            if (isEdit && entityId) {
                // No enviar el campo password si está vacío (evita errores de validación en el backend)
                const payload = { ...data } as any;
                if (!payload.password) {
                    delete payload.password;
                }

                response = await api.put(`/users/${entityId}`, payload);
                events.notify.success('Usuario actualizado exitosamente');
                events.crud.updated(response.data);
            } else {
                // En creación sí queremos enviar la contraseña (se asume no vacía por validación)
                response = await api.post('/users', data);
                events.notify.success('Usuario creado exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar usuario';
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