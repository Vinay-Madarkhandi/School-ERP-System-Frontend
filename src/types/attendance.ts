export enum AttendanceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    LATE = 'LATE',
    HALF_DAY = 'HALF_DAY',
    EXCUSED = 'EXCUSED',
    SICK_LEAVE = 'SICK_LEAVE',
    ON_LEAVE = 'ON_LEAVE',
}

export interface Attendance {
    id: string;
    schoolId: string;
    studentId: string;
    classId?: string;
    attendanceDate: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    markedBy?: string;
    markedAt?: string;
    rfidTag?: string;
    isRfidMarked?: boolean;
    remarks?: string;
    absenceReason?: string;
    notificationSent?: boolean;
    notificationSentAt?: string;
    temperature?: number;
    isLate?: boolean;
    lateByMinutes?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AttendanceMarkRequest {
    schoolId: string;
    studentId: string;
    classId?: string;
    attendanceDate: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    remarks?: string;
    absenceReason?: string;
    temperature?: number;
}

export interface BulkAttendanceMarkRequest {
    schoolId: string;
    classId: string;
    attendanceDate: string;
    attendanceRecords: AttendanceMarkRequest[];
}

export interface RFIDRecord {
    rfidTag: string;
    studentId: string;
    checkInTime?: string;
    checkOutTime?: string;
    temperature?: number;
}

export interface RFIDImportRequest {
    schoolId: string;
    importDate: string;
    rfidRecords: RFIDRecord[];
}

export interface AttendanceReport {
    studentId: string;
    studentName?: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    presentDays: number;
    absentDays: number;
    lateDays: number;
    halfDays: number;
    leaveDays: number;
    attendancePercentage: number;
}
