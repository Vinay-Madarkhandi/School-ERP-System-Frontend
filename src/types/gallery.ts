export enum AlbumVisibility {
    PUBLIC = 'PUBLIC',
    PRIVATE = 'PRIVATE',
    SCHOOL_ONLY = 'SCHOOL_ONLY',
    CLASS_ONLY = 'CLASS_ONLY',
    STAFF_ONLY = 'STAFF_ONLY',
}

export enum PhotoStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    ARCHIVED = 'ARCHIVED',
}

export interface Album {
    id: string;
    schoolId: string;
    albumName: string;
    description?: string;
    coverPhotoUrl?: string;
    visibility: AlbumVisibility;
    eventDate?: string;
    location?: string;
    tags?: string[];
    photoCount: number;
    viewCount: number;
    isFeatured: boolean;
    isActive: boolean;
    createdBy: string;
    createdByName?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AlbumRequest {
    schoolId: string;
    albumName: string;
    description?: string;
    coverPhotoUrl?: string;
    visibility?: AlbumVisibility;
    eventDate?: string;
    location?: string;
    tags?: string[];
    isFeatured?: boolean;
    metadata?: Record<string, any>;
}

export interface Photo {
    id: string;
    albumId: string;
    schoolId: string;
    photoTitle?: string;
    description?: string;
    originalUrl: string;
    thumbnailUrl?: string;
    mediumUrl?: string;
    largeUrl?: string;
    fileName: string;
    fileSize?: number;
    fileType?: string;
    mimeType?: string;
    width?: number;
    height?: number;
    status: PhotoStatus;
    tags?: string[];
    location?: string;
    capturedAt?: string;
    uploadedBy: string;
    uploadedByName?: string;
    viewCount: number;
    downloadCount: number;
    isCover: boolean;
    displayOrder: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface PhotoRequest {
    albumId: string;
    schoolId: string;
    photoTitle?: string;
    description?: string;
    originalUrl: string;
    thumbnailUrl?: string;
    mediumUrl?: string;
    largeUrl?: string;
    fileName: string;
    fileSize?: number;
    fileType?: string;
    mimeType?: string;
    width?: number;
    height?: number;
    tags?: string[];
    location?: string;
    capturedAt?: string;
    isCover?: boolean;
    displayOrder?: number;
    metadata?: Record<string, any>;
}
