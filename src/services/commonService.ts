import api from '@/utils/axios';
import type { VehicleType, City } from '@/types/entities';

export interface Country {
    id: number;
    name: string;
    code?: string;
}

export interface Region {
    id: number;
    name: string;
    countryId: number;
}

export const getVehicleTypes = async (): Promise<VehicleType[]> => {
    const response = await api.get('/admin/vehicle-types/all');
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};

export const getCities = async (): Promise<City[]> => {
    const response = await api.get('/admin/cities/all');
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};

export const getCountries = async (): Promise<Country[]> => {
    const response = await api.get('/countries/active');
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};

export const getRegionsByCountry = async (countryId: number): Promise<Region[]> => {
    const response = await api.get(`/countries/${countryId}/regions/all`);
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};

export const getCitiesByRegion = async (regionId: number): Promise<City[]> => {
    const response = await api.get(`/regions/${regionId}/cities/all`);
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
};
