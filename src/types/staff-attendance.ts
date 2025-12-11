import { AttendanceStatus } from './attendance';

export enum LeaveStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    CANCELLED = 'CANCELLED',
}

export enum LeaveType {
    SICK_LEAVE = 'SICK_LEAVE',
    CASUAL_LEAVE = 'CASUAL_LEAVE',
    EARNED_LEAVE = 'EARNED_LEAVE',
    MATERNITY_LEAVE = 'MATERNITY_LEAVE',
    PATERNITY_LEAVE = 'PATERNITY_LEAVE',
    UNPAID_LEAVE = 'UNPAID_LEAVE',
    COMPENSATORY_OFF = 'COMPENSATORY_OFF',
    BEREAVEMENT_LEAVE = 'BEREAVEMENT_LEAVE',
    STUDY_LEAVE = 'STUDY_LEAVE',
    SABBATICAL = 'SABBATICAL',
}

export interface StaffAttendance {
    id: string;
    schoolId: string;
    staffId: string;
    attendanceDate: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    workingHours?: number;
    markedBy?: string;
    markedAt?: string;
    leaveId?: string;
    isOnLeave?: boolean;
    remarks?: string;
    isLate?: boolean;
    lateByMinutes?: number;
    overtimeHours?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface StaffAttendanceMarkRequest {
    schoolId: string;
    staffId: string;
    attendanceDate: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    remarks?: string;
}

export interface StaffAttendanceReport {
    staffId: string;
    staffName?: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    presentDays: number;
    absentDays: number;
    lateDays: number;
    leaveDays: number;
    attendancePercentage: number;
    averageWorkingHours: number;
    totalOvertimeHours: number;
}

export interface Leave {
    id: string;
    schoolId: string;
    staffId: string;
    leaveType: LeaveType;
    startDate: string;
    endDate: string;
    totalDays: number;
    reason?: string;
    status: LeaveStatus;
    approvedBy?: string;
    approvedAt?: string;
    rejectedBy?: string;
    rejectedAt?: string;
    rejectionReason?: string;
    approverComments?: string;
    attachmentUrl?: string;
    isHalfDay?: boolean;
    contactDuringLeave?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface LeaveRequest {
    schoolId: string;
    staffId: string;
    leaveType: LeaveType;
    startDate: string;
    endDate: string;
    reason?: string;
    isHalfDay?: boolean;
    contactDuringLeave?: string;
}

export interface LeaveApprovalRequest {
    comments?: string;
}

export interface LeaveRejectionRequest {
    reason: string;
}
