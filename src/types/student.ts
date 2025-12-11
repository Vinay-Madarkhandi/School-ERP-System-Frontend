export enum StudentStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    GRADUATED = 'GRADUATED',
    TRANSFERRED = 'TRANSFERRED',
    SUSPENDED = 'SUSPENDED',
    EXPELLED = 'EXPELLED',
    WITHDRAWN = 'WITHDRAWN',
}

export enum BloodGroup {
    A_POSITIVE = 'A_POSITIVE',
    A_NEGATIVE = 'A_NEGATIVE',
    B_POSITIVE = 'B_POSITIVE',
    B_NEGATIVE = 'B_NEGATIVE',
    AB_POSITIVE = 'AB_POSITIVE',
    AB_NEGATIVE = 'AB_NEGATIVE',
    O_POSITIVE = 'O_POSITIVE',
    O_NEGATIVE = 'O_NEGATIVE',
}

export interface Student {
    id: string;
    schoolId: string;
    userId?: string;
    admissionNumber: string;
    rollNumber?: string;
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
    parentId?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    classId?: string;
    section?: string;
    academicYear?: string;
    admissionDate?: string;
    previousSchool?: string;
    previousClass?: string;
    transferCertificateNumber?: string;
    photoUrl?: string;
    birthCertificateUrl?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    height?: number;
    weight?: number;
    identificationMarks?: string;
    status: StudentStatus;
    isTransportRequired?: boolean;
    routeId?: string;
    isHostelRequired?: boolean;
    hostelId?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface StudentCreateRequest {
    schoolId: string;
    userId?: string;
    admissionNumber: string;
    rollNumber?: string;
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
    parentId?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    classId?: string;
    section?: string;
    academicYear?: string;
    admissionDate?: string;
    previousSchool?: string;
    previousClass?: string;
    transferCertificateNumber?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    height?: number;
    weight?: number;
    identificationMarks?: string;
    isTransportRequired?: boolean;
    routeId?: string;
    isHostelRequired?: boolean;
    hostelId?: string;
    metadata?: Record<string, any>;
}

export interface StudentUpdateRequest {
    rollNumber?: string;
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
    parentId?: string;
    fatherName?: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    fatherEmail?: string;
    motherName?: string;
    motherOccupation?: string;
    motherPhone?: string;
    motherEmail?: string;
    guardianName?: string;
    guardianRelation?: string;
    guardianPhone?: string;
    guardianEmail?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    classId?: string;
    section?: string;
    academicYear?: string;
    medicalInfo?: string;
    allergies?: string;
    specialNeeds?: string;
    height?: number;
    weight?: number;
    identificationMarks?: string;
    status?: StudentStatus;
    isTransportRequired?: boolean;
    routeId?: string;
    isHostelRequired?: boolean;
    hostelId?: string;
    metadata?: Record<string, any>;
}
