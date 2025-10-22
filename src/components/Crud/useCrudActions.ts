import { useCallback } from 'react';
import { useGlobalEvents } from '@/hooks/useGlobalEvents';
import { useEventBus } from '@/contexts/EventBusContext';
import api from '@/utils/axios';
import {useApp} from "@/contexts/AppContext";
import {useTranslation} from "react-i18next";

interface UseCrudActionsOptions {
    entityName: string;
    apiEndpoint: string;
}

export const useCrudActions = <T extends Record<string, any> & { id?: string | number }>(
    options: UseCrudActionsOptions
) => {
    const { entityName, apiEndpoint } = options;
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

    }, [events, entityName, apiEndpoint]);

    const handleToggleStatus = useCallback(async (entity: T, statusField: keyof T) => {
        try {
            const newStatus = !entity[statusField];
            await api.patch(`${apiEndpoint}/${entity.id}`, { [statusField]: newStatus });

            const updatedEntity = { ...entity, [statusField]: newStatus };
            const actionText = newStatus ? t('active') : t('inactive');

            events.notify.success(`${entityName} ${actionText} exitosamente`);
            events.crud.updated(updatedEntity);
        } catch (error) {
            events.notify.error(`Error al cambiar estado de ${entityName}`);
        }
    }, [events, entityName, apiEndpoint]);

    return {
        handleCreate,
        handleEdit,
        handleDelete,
        handleToggleStatus,
        events
    };
};