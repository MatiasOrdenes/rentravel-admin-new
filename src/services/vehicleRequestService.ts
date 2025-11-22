import api from '@/utils/axios';
import type { VehicleRequest } from '@/types/entities';

const API_BASE = '/vehicle-requests';

// ========== GET REQUESTS ==========

export interface PaginatedVehicleRequests {
    items: VehicleRequest[];
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
}

export const getMyRequests = async (page: number = 1, perPage: number = 10): Promise<PaginatedVehicleRequests> => {
    const response = await api.get(`${API_BASE}/my-requests`, {
        params: { page, perPage }
    });
    return response.data;
};

export const getAllRequests = async (): Promise<VehicleRequest[]> => {
    const response = await api.get(API_BASE);
    return response.data;
};

export const getRequestById = async (id: number): Promise<VehicleRequest> => {
    const response = await api.get(`${API_BASE}/${id}`);
    return response.data;
};

// ========== CREATE REQUEST ==========

export interface CreateVehicleRequestDto {
    vehicleId: number;
    startDate: string; // ISO date string
    endDate: string; // ISO date string
    acceptWarranty: boolean;
}

export const createRequest = async (data: CreateVehicleRequestDto): Promise<VehicleRequest> => {
    const response = await api.post(API_BASE, data);
    return response.data;
};

// ========== APPROVE / REJECT ==========

export const approveRequest = async (id: number): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/approve`);
    return response.data;
};

export const rejectRequest = async (id: number): Promise<VehicleRequest> => {
    const response = await api.post(`${API_BASE}/${id}/reject`);
    return response.data;
};

// ========== BULK ACTIONS ==========

export const bulkApproveRequests = async (ids: number[]): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/approve`, { ids });
    return response.data;
};

export const bulkRejectRequests = async (ids: number[]): Promise<VehicleRequest[]> => {
    const response = await api.post(`${API_BASE}/bulk/reject`, { ids });
    return response.data;
};
