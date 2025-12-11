export enum AssetCategory {
    FURNITURE = 'FURNITURE',
    ELECTRONICS = 'ELECTRONICS',
    IT_EQUIPMENT = 'IT_EQUIPMENT',
    LAB_EQUIPMENT = 'LAB_EQUIPMENT',
    SPORTS_EQUIPMENT = 'SPORTS_EQUIPMENT',
    MUSICAL_INSTRUMENT = 'MUSICAL_INSTRUMENT',
    VEHICLE = 'VEHICLE',
    BUILDING = 'BUILDING',
    OFFICE_EQUIPMENT = 'OFFICE_EQUIPMENT',
    CLASSROOM_EQUIPMENT = 'CLASSROOM_EQUIPMENT',
    LIBRARY_EQUIPMENT = 'LIBRARY_EQUIPMENT',
    KITCHEN_EQUIPMENT = 'KITCHEN_EQUIPMENT',
    CLEANING_EQUIPMENT = 'CLEANING_EQUIPMENT',
    SECURITY_EQUIPMENT = 'SECURITY_EQUIPMENT',
    MEDICAL_EQUIPMENT = 'MEDICAL_EQUIPMENT',
    OTHER = 'OTHER',
}

export enum AssetStatus {
    AVAILABLE = 'AVAILABLE',
    IN_USE = 'IN_USE',
    UNDER_MAINTENANCE = 'UNDER_MAINTENANCE',
    DAMAGED = 'DAMAGED',
    DISPOSED = 'DISPOSED',
    LOST = 'LOST',
    RESERVED = 'RESERVED',
}

export enum AssetCondition {
    NEW = 'NEW',
    EXCELLENT = 'EXCELLENT',
    GOOD = 'GOOD',
    FAIR = 'FAIR',
    POOR = 'POOR',
    DAMAGED = 'DAMAGED',
    UNUSABLE = 'UNUSABLE',
}

export enum AllocationStatus {
    ACTIVE = 'ACTIVE',
    RETURNED = 'RETURNED',
    TRANSFERRED = 'TRANSFERRED',
    LOST = 'LOST',
    DAMAGED = 'DAMAGED',
}

export enum MaintenanceStatus {
    SCHEDULED = 'SCHEDULED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    OVERDUE = 'OVERDUE',
}

export enum MaintenanceType {
    PREVENTIVE = 'PREVENTIVE',
    CORRECTIVE = 'CORRECTIVE',
    EMERGENCY = 'EMERGENCY',
    INSPECTION = 'INSPECTION',
    CALIBRATION = 'CALIBRATION',
}

export interface Asset {
    id: string;
    schoolId: string;
    assetCode: string;
    assetName: string;
    description?: string;
    category: AssetCategory;
    subCategory?: string;
    brand?: string;
    model?: string;
    serialNumber?: string;
    barcode?: string;
    purchaseDate?: string;
    purchasePrice?: number;
    vendorName?: string;
    vendorContact?: string;
    warrantyExpiry?: string;
    expectedLifeYears?: number;
    depreciationRate?: number;
    currentValue?: number;
    location?: string;
    roomNumber?: string;
    department?: string;
    custodianId?: string;
    custodianName?: string;
    status: AssetStatus;
    condition: AssetCondition;
    lastMaintenanceDate?: string;
    nextMaintenanceDate?: string;
    imageUrl?: string;
    qrCodeUrl?: string;
    specifications?: Record<string, any>;
    tags?: string[];
    metadata?: Record<string, any>;
    addedBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface AssetRequest {
    schoolId: string;
    assetCode: string;
    assetName: string;
    description?: string;
    category: AssetCategory;
    subCategory?: string;
    brand?: string;
    model?: string;
    serialNumber?: string;
    barcode?: string;
    purchaseDate?: string;
    purchasePrice?: number;
    vendorName?: string;
    vendorContact?: string;
    warrantyExpiry?: string;
    expectedLifeYears?: number;
    depreciationRate?: number;
    currentValue?: number;
    location?: string;
    roomNumber?: string;
    department?: string;
    custodianId?: string;
    custodianName?: string;
    status?: AssetStatus;
    condition?: AssetCondition;
    lastMaintenanceDate?: string;
    nextMaintenanceDate?: string;
    imageUrl?: string;
    qrCodeUrl?: string;
    specifications?: Record<string, any>;
    tags?: string[];
    metadata?: Record<string, any>;
}

export interface AssetAllocation {
    id: string;
    schoolId: string;
    assetId: string;
    assetName?: string;
    assetCode?: string;
    allocatedToId: string;
    allocatedToType: string;
    allocatedToName?: string;
    department?: string;
    location?: string;
    roomNumber?: string;
    allocationDate: string;
    expectedReturnDate?: string;
    actualReturnDate?: string;
    allocatedBy?: string;
    allocatedByName?: string;
    returnedBy?: string;
    returnedByName?: string;
    status: AllocationStatus;
    conditionOnAllocation?: AssetCondition;
    conditionOnReturn?: AssetCondition;
    purpose?: string;
    remarks?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AssetAllocationRequest {
    schoolId: string;
    assetId: string;
    allocatedToId: string;
    allocatedToType: string;
    allocatedToName?: string;
    department?: string;
    location?: string;
    roomNumber?: string;
    expectedReturnDate?: string;
    allocatedBy?: string;
    allocatedByName?: string;
    conditionOnAllocation?: AssetCondition;
    purpose?: string;
    remarks?: string;
    metadata?: Record<string, any>;
}

export interface MaintenanceSchedule {
    id: string;
    schoolId: string;
    assetId: string;
    assetName?: string;
    assetCode?: string;
    maintenanceType: MaintenanceType;
    title: string;
    description?: string;
    scheduledDate: string;
    completedDate?: string;
    estimatedCost?: number;
    actualCost?: number;
    vendorName?: string;
    vendorContact?: string;
    technicianName?: string;
    status: MaintenanceStatus;
    priority?: string;
    workPerformed?: string;
    partsReplaced?: string;
    nextMaintenanceDate?: string;
    conditionBefore?: AssetCondition;
    conditionAfter?: AssetCondition;
    attachments?: string[];
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface MaintenanceScheduleRequest {
    schoolId: string;
    assetId: string;
    maintenanceType: MaintenanceType;
    title: string;
    description?: string;
    scheduledDate: string;
    estimatedCost?: number;
    vendorName?: string;
    vendorContact?: string;
    technicianName?: string;
    priority?: string;
    conditionBefore?: AssetCondition;
    attachments?: string[];
    metadata?: Record<string, any>;
}
