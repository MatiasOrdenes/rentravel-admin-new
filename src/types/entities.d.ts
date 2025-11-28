export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    type: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface Brand {
    id: number;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface Country {
    id: number;
    name: string;
    phonePrefix: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface Region {
    id: number;
    shortName: string;
    name: string;
    countryId: number;
    country?: Country;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface City {
    id: number;
    name: string;
    regionId: number;
    region?: Region;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export type Documentable = "car" | "client" | "associate"

export interface DocumentRequirement {
    id: number;
    applicableTo: Documentable;
    name: string;
    required: boolean;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface VehicleType {
    id: number;
    name: string;
    vehicleType: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Vehicle {
    id: number;
    userId: number;
    vehicleTypeId: number;
    cityId?: number;
    nombre: string;
    registerNumber: string;
    basePrice?: number;
    warranty?: number;
    seats?: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    // Relations
    user?: User;
    vehicleType?: VehicleType;
    city?: City;
    brand?: Brand;
    images?: VehicleImage[];
    schedules?: VehicleSchedule[];
    documents?: VehicleDocument[];
}

export interface VehicleImage {
    id: number;
    vehicleId: number;
    image: string;
    isSelected: boolean;
    createdAt: string;
    updatedAt: string;
    // Relations
    vehicle?: Vehicle;
}

export interface VehicleSchedule {
    id: number;
    vehicleId: number;
    date: string; // ISO date string
    isAvailable: boolean;
    createdAt: string;
    updatedAt: string;
    // Relations
    vehicle?: Vehicle;
}

export interface VehicleDocument {
    id: number;
    vehicleId: number;
    documentRequirementId: number;
    image: string;
    createdAt: string;
    updatedAt: string;
    // Relations
    vehicle?: Vehicle;
    documentRequirement?: DocumentRequirement;
}

export interface VehicleRequest {
    id: number;
    userId: number | null;
    vehicleId: number;
    startDate: string;
    endDate: string;
    acceptWarranty: boolean;
    approved: boolean | null; // null = pendiente, true = aprobada, false = rechazada
    approvedAt: string | null;
    approvedBy: number | null;
    createdAt: string;
    updatedAt: string;
    // Relations
    user?: User | null;
    vehicle?: Vehicle;
    approver?: User | null;
}

