import api from '@/utils/axios';

const API_BASE = '/admin/vehicle-requests';

export interface CreateVehicleRequestData {
    vehicleId: number;
    startDate: string; // formato: YYYY-MM-DD
    endDate: string;   // formato: YYYY-MM-DD
    acceptWarranty: boolean;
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

// Obtener mis solicitudes
export const getMyRequests = async (): Promise<VehicleRequest[]> => {
    const response = await api.get(`${API_BASE}/my-requests`);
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
export const approveRequest = async (id: number): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/approve`);
    return response.data;
};

// Rechazar una solicitud
export const rejectRequest = async (id: number): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/reject`);
    return response.data;
};

// Aprobar múltiples solicitudes
export const bulkApproveRequests = async (ids: number[]): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/approve`, { ids });
    return response.data;
};

// Rechazar múltiples solicitudes
export const bulkRejectRequests = async (ids: number[]): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/reject`, { ids });
    return response.data;
};
