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


