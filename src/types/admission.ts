import { BloodGroup } from './student';

export enum AdmissionStatus {
    DRAFT = 'DRAFT',
    SUBMITTED = 'SUBMITTED',
    UNDER_REVIEW = 'UNDER_REVIEW',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    WAITLISTED = 'WAITLISTED',
    WITHDRAWN = 'WITHDRAWN',
    ENROLLED = 'ENROLLED',
}

export interface Admission {
    id: string;
    schoolId: string;
    applicationNumber: string;
    academicYear: string;
    applyingForClassId?: string;
    applyingForClassName?: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    caste?: string;
    category?: string;
    motherTongue?: string;
    email?: string;
    phoneNumber?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    fatherAnnualIncome?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    motherAnnualIncome?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    previousSchool?: string;
    previousClass?: string;
    previousPercentage?: string;
    transferCertificateNumber?: string;
    photoUrl?: string;
    birthCertificateUrl?: string;
    transferCertificateUrl?: string;
    previousMarksheetUrl?: string;
    aadharCardUrl?: string;
    otherDocumentsUrl?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    status: AdmissionStatus;
    submittedAt?: string;
    reviewedBy?: string;
    reviewedAt?: string;
    reviewComments?: string;
    approvedBy?: string;
    approvedAt?: string;
    approvalComments?: string;
    rejectedBy?: string;
    rejectedAt?: string;
    rejectionReason?: string;
    admissionFeePaid?: boolean;
    admissionFeeAmount?: string;
    admissionFeeReceiptNumber?: string;
    admissionDate?: string;
    studentId?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AdmissionCreateRequest {
    schoolId: string;
    academicYear: string;
    applyingForClassId?: string;
    applyingForClassName?: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    caste?: string;
    category?: string;
    motherTongue?: string;
    email?: string;
    phoneNumber?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    fatherAnnualIncome?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    motherAnnualIncome?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    previousSchool?: string;
    previousClass?: string;
    previousPercentage?: string;
    transferCertificateNumber?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    metadata?: Record<string, any>;
}

export interface AdmissionUpdateRequest {
    applyingForClassId?: string;
    applyingForClassName?: string;
    firstName?: string;
    lastName?: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    caste?: string;
    category?: string;
    motherTongue?: string;
    email?: string;
    phoneNumber?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    fatherAnnualIncome?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    motherAnnualIncome?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    previousSchool?: string;
    previousClass?: string;
    previousPercentage?: string;
    transferCertificateNumber?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    status?: AdmissionStatus;
    metadata?: Record<string, any>;
}

export interface ApprovalRequest {
    comments?: string;
    admissionFeeAmount?: string;
}

export interface RejectionRequest {
    reason: string;
}
