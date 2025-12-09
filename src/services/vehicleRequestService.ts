import api from '@/utils/axios';

const API_BASE = '/vehicle-requests';

export interface CreateVehicleRequestData {
    vehicleId: number;
    startDate: string; // formato: YYYY-MM-DD
    endDate: string;   // formato: YYYY-MM-DD
    acceptWarranty: boolean;
    userId?: number;   // ID del usuario autenticado (opcional)
    extraItems?: { extraItemId: number; amount: number }[];
}

export interface VehicleRequest {
    id: number;
    userId: number;
    vehicleId: number;
    startDate: string;
    endDate: string;
    acceptWarranty: boolean;
    approved: boolean | null;
    approvedAt: string | null;
    approvedBy: number | null;
    createdAt: string;
    updatedAt: string;
    vehicle?: any;
    user?: any;
    approver?: any;
}

// Crear una solicitud de vehículo
export const createVehicleRequest = async (data: CreateVehicleRequestData): Promise<VehicleRequest> => {
    const response = await api.post<VehicleRequest>('/vehicle-requests', data);
    return response.data;
};

// Obtener mis solicitudes (enviadas)
export const getMyRequests = async (page: number = 1, perPage: number = 10): Promise<any> => {
    const response = await api.get(`${API_BASE}/my-requests`, {
        params: { page, perPage }
    });
    return response.data;
};

// Obtener solicitudes recibidas (en mis vehículos)
export const getReceivedRequests = async (page: number = 1, perPage: number = 10): Promise<any> => {
    const response = await api.get(`${API_BASE}/received-requests`, {
        params: { page, perPage }
    });
    return response.data;
};

// Obtener todas las solicitudes (admin)
export const getAllRequests = async (): Promise<VehicleRequest[]> => {
    const response = await api.get(API_BASE);
    return response.data;
};

// Obtener una solicitud por ID
export const getRequestById = async (id: number): Promise<VehicleRequest> => {
    const response = await api.get(`${API_BASE}/${id}`);
    return response.data;
};

// Aprobar una solicitud
export const approveRequest = async (id: number, message?: string): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/approve`, { message });
    return response.data;
};

// Rechazar una solicitud
export const rejectRequest = async (id: number, message?: string): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/reject`, { message });
    return response.data;
};

// Aprobar múltiples solicitudes
export const bulkApproveRequests = async (ids: number[], message?: string): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/approve`, { ids, message });
    return response.data;
};

// Rechazar múltiples solicitudes
export const bulkRejectRequests = async (ids: number[], message?: string): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/reject`, { ids, message });
    return response.data;
};
