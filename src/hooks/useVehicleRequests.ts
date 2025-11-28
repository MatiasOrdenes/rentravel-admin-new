import { useState, useEffect, useCallback } from 'react';
import { 
    getMyRequests, 
    approveRequest, 
    rejectRequest,
    bulkApproveRequests,
    bulkRejectRequests
} from '@/services/vehicleRequestService';
import type { VehicleRequest } from '@/types/entities';
import { useApp } from '@/contexts/AppContext';

export const useVehicleRequests = () => {
    const [requests, setRequests] = useState<VehicleRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { showToast } = useApp();

    // Cargar solicitudes
    const fetchRequests = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getMyRequests(page, perPage);
            setRequests(data.items);
            setTotal(data.total);
            setTotalPages(data.totalPages);
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al cargar las solicitudes';
            setError(message);
            showToast({
                type: 'error',
                title: 'Error',
                description: message
            });
        } finally {
            setLoading(false);
        }
    }, [page, perPage, showToast]);

    // Aprobar solicitud individual
    const handleApprove = useCallback(async (id: number, message: string) => {
        try {
            await approveRequest(id, message);
            showToast({
                type: 'success',
                title: 'Éxito',
                description: 'Solicitud aprobada exitosamente'
            });
            await fetchRequests(); // Recargar la lista
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al aprobar la solicitud';
            showToast({
                type: 'error',
                title: 'Error',
                description: message
            });
            return false;
        }
    }, [fetchRequests, showToast]);

    // Rechazar solicitud individual
    const handleReject = useCallback(async (id: number, message: string) => {
        try {
            await rejectRequest(id, message);
            showToast({
                type: 'success',
                title: 'Éxito',
                description: 'Solicitud rechazada exitosamente'
            });
            await fetchRequests(); // Recargar la lista
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al rechazar la solicitud';
            showToast({
                type: 'error',
                title: 'Error',
                description: message
            });
            return false;
        }
    }, [fetchRequests, showToast]);

    // Aprobar múltiples solicitudes
    const handleBulkApprove = useCallback(async (ids: number[], message: string) => {
        try {
            await bulkApproveRequests(ids, message);
            showToast({
                type: 'success',
                title: 'Éxito',
                description: `${ids.length} solicitudes aprobadas exitosamente`
            });
            await fetchRequests(); // Recargar la lista
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al aprobar las solicitudes';
            showToast({
                type: 'error',
                title: 'Error',
                description: message
            });
            return false;
        }
    }, [fetchRequests, showToast]);

    // Rechazar múltiples solicitudes
    const handleBulkReject = useCallback(async (ids: number[], message: string) => {
        try {
            await bulkRejectRequests(ids, message);
            showToast({
                type: 'success',
                title: 'Éxito',
                description: `${ids.length} solicitudes rechazadas exitosamente`
            });
            await fetchRequests(); // Recargar la lista
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al rechazar las solicitudes';
            showToast({
                type: 'error',
                title: 'Error',
                description: message
            });
            return false;
        }
    }, [fetchRequests, showToast]);

    // Cargar al montar el componente
    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    return {
        requests,
        loading,
        error,
        page,
        perPage,
        total,
        totalPages,
        setPage,
        setPerPage,
        fetchRequests,
        handleApprove,
        handleReject,
        handleBulkApprove,
        handleBulkReject,
    };
};
