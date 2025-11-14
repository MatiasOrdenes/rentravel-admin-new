import api from '@/utils/axios';

export interface UserProfile {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: string;
    countryId?: number;
    regionId?: number;
    cityId?: number;
    address?: string;
    type: string;
    country?: { id: number; name: string };
    region?: { id: number; name: string };
    city?: { id: number; name: string };
}

export interface UpdateProfileData {
    firstName?: string;
    lastName?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: string;
    countryId?: number;
    regionId?: number;
    cityId?: number;
    address?: string;
}

export interface DocumentRequirement {
    id: number;
    name: string;
    applicableTo: string;
    required: boolean;
    active: boolean;
}

export interface UserDocument {
    id: number;
    userId: number;
    documentRequirementId: number;
    filePath: string;
    createdAt: string;
    updatedAt: string;
    documentRequirement: DocumentRequirement;
}

export interface UploadDocumentData {
    documentRequirementId: number;
    filePath: string;
}

export const getProfile = async (): Promise<UserProfile> => {
    const response = await api.get('/users/profile');
    return response.data;
};

export const updateProfile = async (data: UpdateProfileData): Promise<UserProfile> => {
    const response = await api.put('/users/profile', data);
    return response.data;
};

export const getUserDocuments = async (): Promise<UserDocument[]> => {
    const response = await api.get('/users/documents');
    return Array.isArray(response.data) ? response.data : [];
};

export const getDocumentRequirements = async (): Promise<DocumentRequirement[]> => {
    const response = await api.get('/users/documents/requirements');
    return Array.isArray(response.data) ? response.data : [];
};

export const uploadDocument = async (data: UploadDocumentData): Promise<UserDocument> => {
    const response = await api.post('/users/documents', data);
    return response.data;
};

export const deleteDocument = async (documentId: number): Promise<void> => {
    await api.delete(`/users/documents/${documentId}`);
};
