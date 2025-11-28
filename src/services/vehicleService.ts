import api from '@/utils/axios';
import type { Vehicle, VehicleImage, VehicleSchedule, VehicleDocument, VehicleType } from '@/types/entities';

const API_BASE = '/admin/vehicles';

// ========== VEHICLE TYPES (PUBLIC) ==========

export const getVehicleTypes = async (): Promise<VehicleType[]> => {
    const response = await api.get('/admin/vehicle-types/all');
    return response.data;
};

// ========== VEHICLE SEARCH (PUBLIC) ==========

export interface SearchVehiclesParams {
    cityId: number;
    startDate: string;
    endDate: string;
    vehicleTypeId?: number;
    priceMin?: number;
    priceMax?: number;
    page?: number;
    perPage?: number;
    sortBy?: string;
}

export interface SearchVehiclesResult {
    items: Vehicle[];
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
}

export const searchVehicles = async (params: SearchVehiclesParams): Promise<SearchVehiclesResult> => {
    const queryParams = new URLSearchParams();
    queryParams.append('cityId', params.cityId.toString());
    queryParams.append('startDate', params.startDate);
    queryParams.append('endDate', params.endDate);
    
    if (params.vehicleTypeId) queryParams.append('vehicleTypeId', params.vehicleTypeId.toString());
    if (params.priceMin !== undefined) queryParams.append('priceMin', params.priceMin.toString());
    if (params.priceMax !== undefined) queryParams.append('priceMax', params.priceMax.toString());
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.perPage) queryParams.append('perPage', params.perPage.toString());
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);

    const response = await api.get(`/search/vehicles?${queryParams}`);
    return response.data;
};

// ========== VEHICLE CRUD ==========

export const getMyVehicles = async (params?: {
    page?: number;
    perPage?: number;
    search?: string;
}) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.perPage) queryParams.append('perPage', params.perPage.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await api.get(`${API_BASE}/my-vehicles?${queryParams}`);
    return response.data;
};

export const getVehicleById = async (id: number): Promise<Vehicle> => {
    const response = await api.get(`${API_BASE}/${id}`);
    return response.data;
};

export const createVehicle = async (data: {
    vehicleTypeId: number;
    nombre: string;
    registerNumber: string;
    cityId?: number;
    basePrice?: number;
    warranty?: number;
    seats?: number;
    isActive?: boolean;
}): Promise<Vehicle> => {
    const response = await api.post(API_BASE, data);
    return response.data;
};

export const updateVehicle = async (id: number, data: {
    vehicleTypeId?: number;
    nombre?: string;
    registerNumber?: string;
    cityId?: number;
    basePrice?: number;
    warranty?: number;
    seats?: number;
    isActive?: boolean;
}): Promise<Vehicle> => {
    const response = await api.put(`${API_BASE}/${id}`, data);
    return response.data;
};

export const deleteVehicle = async (id: number): Promise<void> => {
    await api.delete(`${API_BASE}/${id}`);
};

// ========== VEHICLE IMAGES ==========

export const getVehicleImages = async (vehicleId: number): Promise<VehicleImage[]> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/images`);
    return response.data;
};

export const getSelectedImage = async (vehicleId: number): Promise<VehicleImage> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/images/selected`);
    return response.data;
};

export const createVehicleImage = async (vehicleId: number, data: {
    image: string;
    isSelected?: boolean;
}): Promise<VehicleImage> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/images`, data);
    return response.data;
};

export const setSelectedImage = async (imageId: number): Promise<VehicleImage> => {
    const response = await api.patch(`${API_BASE}/images/${imageId}/set-selected`);
    return response.data;
};

export const updateVehicleImage = async (imageId: number, data: {
    image: string;
}): Promise<VehicleImage> => {
    const response = await api.put(`${API_BASE}/images/${imageId}`, data);
    return response.data;
};

export const deleteVehicleImage = async (imageId: number): Promise<void> => {
    await api.delete(`${API_BASE}/images/${imageId}`);
};

// ========== VEHICLE SCHEDULES ==========

export const getVehicleSchedules = async (vehicleId: number): Promise<VehicleSchedule[]> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/schedules`);
    return response.data;
};

export const getSchedulesByDateRange = async (
    vehicleId: number,
    startDate: string,
    endDate: string
): Promise<VehicleSchedule[]> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/schedules/range`, {
        params: { startDate, endDate }
    });
    return response.data;
};

export const checkAvailability = async (
    vehicleId: number,
    date: string
): Promise<{ isAvailable: boolean }> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/schedules/check-availability`, {
        params: { date }
    });
    return response.data;
};

export const checkDateRangeAvailability = async (
    vehicleId: number,
    startDate: string,
    endDate: string
): Promise<{ isAvailable: boolean }> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/schedules/check-range-availability`, {
        params: { startDate, endDate }
    });
    return response.data;
};

export const blockDate = async (vehicleId: number, date: string): Promise<VehicleSchedule> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/schedules/block-date`, { date });
    return response.data;
};

export const unblockDate = async (vehicleId: number, date: string): Promise<VehicleSchedule> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/schedules/unblock-date`, { date });
    return response.data;
};

export const blockDateRange = async (
    vehicleId: number,
    startDate: string,
    endDate: string
): Promise<VehicleSchedule[]> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/schedules/block-range`, {
        startDate,
        endDate
    });
    return response.data;
};

export const unblockDateRange = async (
    vehicleId: number,
    startDate: string,
    endDate: string
): Promise<VehicleSchedule[]> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/schedules/unblock-range`, {
        startDate,
        endDate
    });
    return response.data;
};

export const deleteSchedule = async (scheduleId: number): Promise<void> => {
    await api.delete(`${API_BASE}/schedules/${scheduleId}`);
};

// ========== VEHICLE DOCUMENTS ==========

export const getVehicleDocuments = async (vehicleId: number): Promise<VehicleDocument[]> => {
    const response = await api.get(`${API_BASE}/${vehicleId}/documents`);
    return response.data;
};

export const getDocumentsByRequirement = async (vehicleId: number) => {
    const response = await api.get(`${API_BASE}/${vehicleId}/documents/by-requirement`);
    return response.data;
};

export const checkRequiredDocuments = async (vehicleId: number, applicableTo: string) => {
    const response = await api.get(`${API_BASE}/${vehicleId}/documents/check-required`, {
        params: { applicableTo }
    });
    return response.data;
};

export const getDocumentById = async (documentId: number): Promise<VehicleDocument> => {
    const response = await api.get(`${API_BASE}/documents/${documentId}`);
    return response.data;
};

export const createVehicleDocument = async (vehicleId: number, data: {
    documentRequirementId: number;
    image: string;
}): Promise<VehicleDocument> => {
    const response = await api.post(`${API_BASE}/${vehicleId}/documents`, data);
    return response.data;
};

export const updateVehicleDocument = async (documentId: number, data: {
    image: string;
}): Promise<VehicleDocument> => {
    const response = await api.put(`${API_BASE}/documents/${documentId}`, data);
    return response.data;
};

export const deleteVehicleDocument = async (documentId: number): Promise<void> => {
    await api.delete(`${API_BASE}/documents/${documentId}`);
};
