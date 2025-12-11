import { ExamType } from './exam';

export enum DayOfWeek {
    MONDAY = 'MONDAY',
    TUESDAY = 'TUESDAY',
    WEDNESDAY = 'WEDNESDAY',
    THURSDAY = 'THURSDAY',
    FRIDAY = 'FRIDAY',
    SATURDAY = 'SATURDAY',
    SUNDAY = 'SUNDAY',
}

export enum PeriodType {
    LECTURE = 'LECTURE',
    PRACTICAL = 'PRACTICAL',
    BREAK = 'BREAK',
    LUNCH = 'LUNCH',
    ASSEMBLY = 'ASSEMBLY',
    SPORTS = 'SPORTS',
    LIBRARY = 'LIBRARY',
    EXTRA_CURRICULAR = 'EXTRA_CURRICULAR',
}

export enum TimetableStatus {
    DRAFT = 'DRAFT',
    ACTIVE = 'ACTIVE',
    ARCHIVED = 'ARCHIVED',
    SUSPENDED = 'SUSPENDED',
}

export interface Period {
    id: string;
    dayOfWeek: DayOfWeek;
    periodNumber: number;
    startTime: string;
    endTime: string;
    subjectId?: string;
    subjectName?: string;
    teacherId?: string;
    teacherName?: string;
    roomNumber?: string;
    periodType: PeriodType;
    notes?: string;
}

export interface ClassTimetable {
    id: string;
    schoolId: string;
    classId: string;
    academicYear: string;
    semester?: string;
    effectiveFrom: string;
    effectiveTo?: string;
    status: TimetableStatus;
    periods: Period[];
    createdBy?: string;
    remarks?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface ExamTimetable {
    id: string;
    schoolId: string;
    examName: string;
    examType?: string;
    classId?: string;
    academicYear: string;
    semester?: string;
    startDate: string;
    endDate: string;
    status: TimetableStatus;
    periods: Period[];
    createdBy?: string;
    instructions?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface ClassTimetableRequest {
    schoolId: string;
    classId: string;
    academicYear: string;
    semester?: string;
    effectiveFrom: string;
    effectiveTo?: string;
    periods?: PeriodRequest[];
    remarks?: string;
}

export interface ExamTimetableRequest {
    schoolId: string;
    examName: string;
    examType?: ExamType;
    classId?: string;
    academicYear: string;
    semester?: string;
    startDate: string;
    endDate: string;
    periods?: PeriodRequest[];
    instructions?: string;
}

export interface PeriodRequest {
    dayOfWeek: DayOfWeek;
    periodNumber: number;
    startTime: string;
    endTime: string;
    subjectId?: string;
    subjectName?: string;
    teacherId?: string;
    teacherName?: string;
    roomNumber?: string;
    periodType?: PeriodType;
    notes?: string;
}

export interface ConflictResponse {
    hasConflicts: boolean;
    conflicts: string[];
    message: string;
}
