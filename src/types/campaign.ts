export enum CampaignStatus {
    DRAFT = 'DRAFT',
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

export interface Campaign {
    id: string;
    schoolId: string;
    name: string;
    description?: string;
    feePackageId: string;
    academicYear?: string;
    startDate?: string;
    endDate?: string;
    dueDate?: string;
    status: CampaignStatus;
    targetClassId?: string;
    targetStudentCount: number;
    assignedStudentCount: number;
    totalAmount: number;
    collectedAmount: number;
    pendingAmount: number;
    collectionPercentage: number;
    discountApplicable?: boolean;
    discountPercentage?: number;
    discountReason?: string;
    createdBy?: string;
    isActive?: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface CampaignRequest {
    schoolId: string;
    name: string;
    description?: string;
    feePackageId: string;
    academicYear?: string;
    startDate?: string;
    endDate?: string;
    dueDate?: string;
    targetClassId?: string;
    targetStudentIds?: string[];
    discountApplicable?: boolean;
    discountPercentage?: number;
    discountReason?: string;
}

export interface CampaignAnalytics {
    totalCampaigns: number;
    activeCampaigns: number;
    completedCampaigns: number;
    draftCampaigns: number;
    totalStudentsTargeted: number;
    totalStudentsAssigned: number;
    totalAmountTargeted: number;
    totalAmountCollected: number;
    totalPendingAmount: number;
    overallCollectionPercentage: number;
    averageCampaignSize: number;
    averageCollectionRate: number;
}
