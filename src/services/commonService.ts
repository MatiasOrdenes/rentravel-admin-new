import api from '@/utils/axios';
import type { VehicleType, City } from '@/types/entities';

export const getVehicleTypes = async (): Promise<VehicleType[]> => {
    const response = await api.get('/admin/vehicle-types/all');
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};

export const getCities = async (): Promise<City[]> => {
    const response = await api.get('/admin/cities/all');
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};
