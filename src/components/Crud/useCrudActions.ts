import { useCallback } from 'react';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';
import { useEventBus } from '@/contexts/EventBusContext';
import api from '@/utils/axios';
import {useApp} from "@/contexts/AppContext";
import {useTranslation} from "react-i18next";

interface UseCrudActionsOptions {
    entityName: string;
    apiEndpoint: string;
    useToggleStatusRoutes?: boolean; // Nueva opción para usar rutas activate/deactivate
}

export const useCrudActions = <T extends Record<string, any> & { id?: string | number }>(
    options: UseCrudActionsOptions
) => {
    const { entityName, apiEndpoint, useToggleStatusRoutes = true } = options;
    const events = useGlobalEvents<T>({ eventPrefix: entityName });
    const { dispatchEvent, dispatchEventWithoutEntity } = useEventBus();
    const {requireConfirmation, closeConfirmation} = useApp();
    const {t} = useTranslation("common");

    const handleCreate = useCallback(() => {
        // Emitir evento local con prefijo de entidad
        events.emitSimple(`${entityName}:create`);
        dispatchEventWithoutEntity(`${entityName}:create`);
    }, [events, entityName, dispatchEventWithoutEntity]);

    const handleEdit = useCallback((entity: T) => {
        events.emitEntity(`${entityName}:edit`, entity);
        // Dispatch the event with the actual entity so listeners receive it
        dispatchEvent(`${entityName}:edit`, entity);
    }, [events, entityName, dispatchEvent]);

    const handleDelete = useCallback(async (entity: T) => {
        requireConfirmation({
            question : t('delete-question'),
            description : t('delete-description'),
            onConfirm: async () => {
                try {
                    await api.delete(`${apiEndpoint}/${entity.id}`);
                    events.notify.success(`${entityName} eliminado exitosamente`);
                    events.crud.deleted(entity);
                } catch (error) {
                    events.notify.error(`Error al eliminar ${entityName}`);
                }
                closeConfirmation();
            }
        })

    }, [events, entityName, apiEndpoint, requireConfirmation, closeConfirmation, t]);

    const handleToggleStatus = useCallback(async (entity: T, statusField: keyof T) => {
        try {
            const newStatus = !entity[statusField];
            
            if (useToggleStatusRoutes) {
                // Usar rutas específicas /activate y /deactivate
                const endpoint = newStatus 
                    ? `${apiEndpoint}/${entity.id}/activate`
                    : `${apiEndpoint}/${entity.id}/deactivate`;
                await api.patch(endpoint);
            } else {
                // Usar PATCH genérico con campo en body
                await api.patch(`${apiEndpoint}/${entity.id}`, { [statusField]: newStatus });
            }

            const updatedEntity = { ...entity, [statusField]: newStatus };
            const actionText = newStatus ? t('active') : t('inactive');

            events.notify.success(`${entityName} ${actionText} exitosamente`);
            events.crud.updated(updatedEntity);
        } catch (error) {
            events.notify.error(`Error al cambiar estado de ${entityName}`);
        }
    }, [events, entityName, apiEndpoint, useToggleStatusRoutes, t]);

    return {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus,
        events
    };
};