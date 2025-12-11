export enum AcademicYearStatus {
    UPCOMING = 'UPCOMING',
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    ARCHIVED = 'ARCHIVED',
}

export interface SchoolSettings {
    id: string;
    schoolId: string;
    schoolName: string;
    schoolCode: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
    website?: string;
    logoUrl?: string;
    establishedYear?: number;
    affiliationNumber?: string;
    board?: string;
    principalName?: string;
    principalEmail?: string;
    principalPhone?: string;
    workingDays?: string[];
    startTime?: string;
    endTime?: string;
    timezone?: string;
    currency?: string;
    language?: string;
    dateFormat?: string;
    timeFormat?: string;
    academicSessionStartMonth?: number;
    enableSms?: boolean;
    enableEmail?: boolean;
    enableNotifications?: boolean;
    enableAttendanceAlerts?: boolean;
    enableFeeReminders?: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface SchoolSettingsRequest {
    schoolId: string;
    schoolName: string;
    schoolCode: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
    website?: string;
    logoUrl?: string;
    establishedYear?: number;
    affiliationNumber?: string;
    board?: string;
    principalName?: string;
    principalEmail?: string;
    principalPhone?: string;
    workingDays?: string[];
    startTime?: string;
    endTime?: string;
    timezone?: string;
    currency?: string;
    language?: string;
    dateFormat?: string;
    timeFormat?: string;
    academicSessionStartMonth?: number;
    enableSms?: boolean;
    enableEmail?: boolean;
    enableNotifications?: boolean;
    enableAttendanceAlerts?: boolean;
    enableFeeReminders?: boolean;
    metadata?: Record<string, any>;
}

export interface AcademicYear {
    id: string;
    schoolId: string;
    yearName: string;
    startDate: string;
    endDate: string;
    status: AcademicYearStatus;
    isCurrent: boolean;
    description?: string;
    totalWorkingDays?: number;
    holidaysCount?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AcademicYearRequest {
    schoolId: string;
    yearName: string;
    startDate: string;
    endDate: string;
    status?: AcademicYearStatus;
    isCurrent?: boolean;
    description?: string;
    totalWorkingDays?: number;
    holidaysCount?: number;
    metadata?: Record<string, any>;
}

export interface SchoolClass {
    id: string;
    schoolId: string;
    className: string;
    classCode: string;
    gradeLevel?: number;
    capacity?: number;
    roomNumber?: string;
    classTeacherId?: string;
    classTeacherName?: string;
    academicYearId?: string;
    isActive: boolean;
    displayOrder?: number;
    description?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface ClassRequest {
    schoolId: string;
    className: string;
    classCode: string;
    gradeLevel?: number;
    capacity?: number;
    roomNumber?: string;
    classTeacherId?: string;
    classTeacherName?: string;
    academicYearId?: string;
    isActive?: boolean;
    displayOrder?: number;
    description?: string;
    metadata?: Record<string, any>;
}

export interface Subject {
    id: string;
    schoolId: string;
    subjectName: string;
    subjectCode: string;
    subjectType?: string;
    description?: string;
    totalMarks?: number;
    passingMarks?: number;
    isElective: boolean;
    isPractical: boolean;
    creditHours?: number;
    displayOrder?: number;
    isActive: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface SubjectRequest {
    schoolId: string;
    subjectName: string;
    subjectCode: string;
    subjectType?: string;
    description?: string;
    totalMarks?: number;
    passingMarks?: number;
    isElective?: boolean;
    isPractical?: boolean;
    creditHours?: number;
    displayOrder?: number;
    isActive?: boolean;
    metadata?: Record<string, any>;
}
