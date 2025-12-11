export enum DocumentType {
    LEAVING_CERTIFICATE = 'LEAVING_CERTIFICATE',
    BONAFIDE_CERTIFICATE = 'BONAFIDE_CERTIFICATE',
    ID_CARD = 'ID_CARD',
    TRANSFER_CERTIFICATE = 'TRANSFER_CERTIFICATE',
    CHARACTER_CERTIFICATE = 'CHARACTER_CERTIFICATE',
    MARK_SHEET = 'MARK_SHEET',
    PROGRESS_REPORT = 'PROGRESS_REPORT',
    FEE_RECEIPT = 'FEE_RECEIPT',
    ADMISSION_FORM = 'ADMISSION_FORM',
    OTHER = 'OTHER',
}

export enum DocumentStatus {
    DRAFT = 'DRAFT',
    PENDING_APPROVAL = 'PENDING_APPROVAL',
    APPROVED = 'APPROVED',
    GENERATED = 'GENERATED',
    ISSUED = 'ISSUED',
    REJECTED = 'REJECTED',
    CANCELLED = 'CANCELLED',
}

export interface Document {
    id: string;
    schoolId: string;
    documentNumber: string;
    documentType: DocumentType;
    status: DocumentStatus;
    title: string;
    studentId: string;
    studentName?: string;
    studentRollNumber?: string;
    className?: string;
    academicYear?: string;
    templateId?: string;
    generatedContent?: string;
    filePath?: string;
    fileName?: string;
    fileSize?: number;
    fileType?: string;
    mimeType?: string;
    requestedById: string;
    requestedByName?: string;
    requestedAt?: string;
    approvedById?: string;
    approvedByName?: string;
    approvedAt?: string;
    issuedById?: string;
    issuedByName?: string;
    issuedAt?: string;
    validFrom?: string;
    validUntil?: string;
    purpose?: string;
    remarks?: string;
    signatureData?: Record<string, any>;
    qrCodeData?: string;
    barcodeData?: string;
    isDuplicate: boolean;
    downloadCount: number;
    lastDownloadedAt?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface LCRequest {
    schoolId: string;
    studentId: string;
    studentName: string;
    fatherName: string;
    motherName: string;
    className: string;
    academicYear: string;
    dateOfBirth: string;
    admissionDate: string;
    leavingDate: string;
    reasonForLeaving: string;
    conduct?: string;
    remarks?: string;
    issueDate?: string;
}

export interface BonafideRequest {
    schoolId: string;
    studentId: string;
    studentName: string;
    fatherName: string;
    className: string;
    academicYear: string;
    purpose: string;
    issueDate?: string;
    validUntil?: string;
}

export interface IDCardRequest {
    schoolId: string;
    studentId: string;
    studentName: string;
    className: string;
    rollNumber: string;
    academicYear: string;
    dateOfBirth?: string;
    bloodGroup?: string;
    address?: string;
    emergencyContact?: string;
    photoUrl?: string;
    validFrom?: string;
    validUntil?: string;
}
