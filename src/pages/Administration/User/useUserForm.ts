
import { useState } from 'react';
import * as yup from 'yup';
import api from '@/utils/axios';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';

export type UserFormData = {
    firstName: string;
    lastName: string;
    email: string;
};

export const useUserForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const events = useGlobalEvents({ eventPrefix: 'user' });

    const validationSchema = yup.object({
        firstName: yup.string().required('El nombre es requerido').min(2, 'Mínimo 2 caracteres'),
        lastName: yup.string().required('El apellido es requerido').min(2, 'Mínimo 2 caracteres'),
        email: yup.string().required('El email es requerido').email('Email inválido'),
        password: yup.string().required('El password es requerido').min(6,"Mínimo 6 caracteres"),
    });

    const handleSubmit = async (data: UserFormData, isEdit: boolean, entityId?: string | number) => {
        setIsLoading(true);
        try {
            let response;
            if (isEdit && entityId) {
                response = await api.put(`/users/${entityId}`, data);
                events.notify.success('Usuario actualizado exitosamente');
                events.crud.updated(response.data);
            } else {
                response = await api.post('/users', data);
                events.notify.success('Usuario creado exitosamente');
                events.crud.created(response.data);
            }
        } catch (error: any) {
            const message = error.response?.data?.message || 'Error al guardar usuario';
            events.notify.error(message);
            throw error; // Re-throw para que el formulario no se cierre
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