export enum SchoolType {
    PRIMARY = 'PRIMARY',
    SECONDARY = 'SECONDARY',
    HIGH_SCHOOL = 'HIGH_SCHOOL',
    COLLEGE = 'COLLEGE',
    UNIVERSITY = 'UNIVERSITY',
    KINDERGARTEN = 'KINDERGARTEN',
    VOCATIONAL = 'VOCATIONAL',
}

export enum SchoolStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    SUSPENDED = 'SUSPENDED',
    PENDING_APPROVAL = 'PENDING_APPROVAL',
}

export enum SubscriptionPlan {
    FREE = 'FREE',
    BASIC = 'BASIC',
    STANDARD = 'STANDARD',
    PREMIUM = 'PREMIUM',
    ENTERPRISE = 'ENTERPRISE',
}

export enum SubscriptionStatus {
    ACTIVE = 'ACTIVE',
    EXPIRED = 'EXPIRED',
    CANCELLED = 'CANCELLED',
    SUSPENDED = 'SUSPENDED',
    TRIAL = 'TRIAL',
}

export interface School {
    id: string;
    code: string;
    name: string;
    type: SchoolType;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    websiteUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    logoUrl?: string;
    establishedYear?: number;
    totalStudents?: number;
    totalStaff?: number;
    metadata?: Record<string, any>;
    status: SchoolStatus;
    isVerified: boolean;
    verifiedAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface SchoolCreateRequest {
    code: string;
    name: string;
    type: SchoolType;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    websiteUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    establishedYear?: number;
    metadata?: Record<string, any>;
}

export interface SchoolUpdateRequest {
    name?: string;
    type?: SchoolType;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    websiteUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    logoUrl?: string;
    establishedYear?: number;
    totalStudents?: number;
    totalStaff?: number;
    status?: SchoolStatus;
    isVerified?: boolean;
    metadata?: Record<string, any>;
}

export interface Subscription {
    id: string;
    schoolId: string;
    plan: SubscriptionPlan;
    status: SubscriptionStatus;
    startDate: string;
    endDate?: string;
    trialEndDate?: string;
    maxStudents?: number;
    maxStaff?: number;
    maxStorageGb?: number;
    price?: number;
    currency: string;
    billingCycle?: string;
    autoRenew: boolean;
    paymentMethod?: string;
    lastPaymentDate?: string;
    nextBillingDate?: string;
    features?: Record<string, any>;
    metadata?: Record<string, any>;
    cancelledAt?: string;
    cancellationReason?: string;
    createdAt: string;
    updatedAt: string;
}

export interface SubscriptionRequest {
    plan: SubscriptionPlan;
    startDate?: string;
    endDate?: string;
    maxStudents?: number;
    maxStaff?: number;
    maxStorageGb?: number;
    price?: number;
    currency?: string;
    billingCycle?: string;
    autoRenew?: boolean;
    paymentMethod?: string;
    features?: Record<string, any>;
    metadata?: Record<string, any>;
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
}
