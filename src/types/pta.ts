export enum MeetingStatus {
    SCHEDULED = 'SCHEDULED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    POSTPONED = 'POSTPONED',
}

export enum MeetingType {
    GENERAL = 'GENERAL',
    EMERGENCY = 'EMERGENCY',
    PARENT_TEACHER = 'PARENT_TEACHER',
    COMMITTEE = 'COMMITTEE',
    ANNUAL = 'ANNUAL',
    SPECIAL = 'SPECIAL',
}

export enum AttendanceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    LATE = 'LATE',
    EXCUSED = 'EXCUSED',
}

export interface PTAMeeting {
    id: string;
    schoolId: string;
    meetingTitle: string;
    meetingType: MeetingType;
    description?: string;
    meetingDate: string;
    startTime: string;
    endTime: string;
    venue?: string;
    roomNumber?: string;
    organizerId?: string;
    organizerName?: string;
    status: MeetingStatus;
    totalInvitees: number;
    totalAttended: number;
    totalAbsent: number;
    meetingLink?: string;
    isVirtual: boolean;
    isMandatory: boolean;
    targetAudience?: string[];
    targetClasses?: string[];
    targetSections?: string[];
    minutesOfMeeting?: string;
    attachments?: string[];
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface PTAMeetingRequest {
    schoolId: string;
    meetingTitle: string;
    meetingType: MeetingType;
    description?: string;
    meetingDate: string;
    startTime: string;
    endTime: string;
    venue?: string;
    roomNumber?: string;
    organizerId?: string;
    organizerName?: string;
    meetingLink?: string;
    isVirtual?: boolean;
    isMandatory?: boolean;
    targetAudience?: string[];
    targetClasses?: string[];
    targetSections?: string[];
    attachments?: string[];
    metadata?: Record<string, any>;
}

export interface MeetingAttendance {
    id: string;
    meetingId: string;
    attendeeId: string;
    attendeeType: string;
    attendeeName?: string;
    attendeeEmail?: string;
    attendeePhone?: string;
    studentId?: string;
    studentName?: string;
    className?: string;
    section?: string;
    status: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    remarks?: string;
    feedback?: string;
    rating?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface MeetingAttendanceRequest {
    meetingId: string;
    attendeeId: string;
    attendeeType: string;
    attendeeName?: string;
    attendeeEmail?: string;
    attendeePhone?: string;
    studentId?: string;
    studentName?: string;
    className?: string;
    section?: string;
    status?: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    remarks?: string;
    feedback?: string;
    rating?: number;
    metadata?: Record<string, any>;
}

export interface MeetingAgenda {
    id: string;
    meetingId: string;
    agendaOrder: number;
    title: string;
    description?: string;
    presenterName?: string;
    durationMinutes?: number;
    discussionPoints?: string[];
    decisionsMade?: string;
    actionItems?: string[];
    isCompleted: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface MeetingAgendaRequest {
    meetingId: string;
    agendaOrder: number;
    title: string;
    description?: string;
    presenterName?: string;
    durationMinutes?: number;
    discussionPoints?: string[];
    decisionsMade?: string;
    actionItems?: string[];
    isCompleted?: boolean;
    metadata?: Record<string, any>;
}
