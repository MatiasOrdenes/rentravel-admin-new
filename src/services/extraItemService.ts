import api from "@/utils/axios";
import type { ExtraItem, RequestExtraItem } from "@/types/entities";

export const getExtraItemsByVehicle = async (vehicleId: number): Promise<ExtraItem[]> => {
    const response = await api.get(`/vehicles/${vehicleId}/extra-items`);
    return response.data;
};

export const getExtraItemById = async (id: number): Promise<ExtraItem> => {
    const response = await api.get(`/extra-items/${id}`);
    return response.data;
};

export const createExtraItem = async (vehicleId: number, data: Partial<ExtraItem>): Promise<ExtraItem> => {
    const response = await api.post(`/vehicles/${vehicleId}/extra-items`, data);
    return response.data;
};

export const createManyExtraItems = async (vehicleId: number, items: Partial<ExtraItem>[]): Promise<ExtraItem[]> => {
    const response = await api.post(`/vehicles/${vehicleId}/extra-items/bulk`, { items });
    return response.data;
};

export const updateExtraItem = async (id: number, data: Partial<ExtraItem>): Promise<ExtraItem> => {
    const response = await api.put(`/extra-items/${id}`, data);
    return response.data;
};

export const deleteExtraItem = async (id: number): Promise<void> => {
    await api.delete(`/extra-items/${id}`);
};

export const getRequestExtraItems = async (requestId: number): Promise<RequestExtraItem[]> => {
    const response = await api.get(`/vehicle-requests/${requestId}/extra-items`);
    return response.data;
};

export const getTotalExtraItems = async (requestId: number): Promise<number> => {
    const response = await api.get(`/vehicle-requests/${requestId}/extra-items/total`);
    return response.data.total;
};
