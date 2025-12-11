export interface User {
    id: string;
    schoolId: string | null;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    role: string;
    permissions?: Record<string, any>;
    isActive: boolean;
    isEmailVerified: boolean;
    isLocked: boolean;
    failedLoginAttempts: number;
    lastLoginAt?: string;
    lastLoginIp?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface UserCreateRequest {
    schoolId: string;
    username: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    role: string;
    permissions?: Record<string, any>;
    metadata?: Record<string, any>;
}

export interface UserUpdateRequest {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    middleName?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    role?: string;
    permissions?: Record<string, any>;
    isActive?: boolean;
    isEmailVerified?: boolean;
    metadata?: Record<string, any>;
}

export interface BulkUserImportRequest {
    users: UserCreateRequest[];
}

export interface BulkUserImportResponse {
    totalUsers: number;
    successCount: number;
    failureCount: number;
    successfulUsers: User[];
    errors: ImportError[];
}

export interface ImportError {
    rowNumber: number;
    username: string;
    email: string;
    errorMessage: string;
}

export interface ChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
}
