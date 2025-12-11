export enum ReportType {
    ATTENDANCE = 'ATTENDANCE',
    ACADEMIC = 'ACADEMIC',
    FINANCIAL = 'FINANCIAL',
    DASHBOARD = 'DASHBOARD',
    CUSTOM = 'CUSTOM',
}

export enum ReportFormat {
    JSON = 'JSON',
    PDF = 'PDF',
    EXCEL = 'EXCEL',
    CSV = 'CSV',
}

export enum ReportStatus {
    PENDING = 'PENDING',
    GENERATING = 'GENERATING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
}

export interface AttendanceReportRequest {
    schoolId: string;
    startDate: string;
    endDate: string;
    classId?: string;
    studentId?: string;
    format?: ReportFormat;
}

export interface AcademicReportRequest {
    schoolId: string;
    examId?: string;
    classId?: string;
    studentId?: string;
    academicYear?: string;
    format?: ReportFormat;
}

export interface FinancialReportRequest {
    schoolId: string;
    reportSubType: string;
    startDate: string;
    endDate: string;
    classId?: string;
    format?: ReportFormat;
}

export interface DashboardStats {
    schoolId: string;
    asOf: string;
    students: {
        total: number;
        active: number;
        inactive: number;
        newThisMonth: number;
    };
    staff: {
        total: number;
        teaching: number;
        nonTeaching: number;
        onLeave: number;
    };
    attendance: {
        todayPercentage: number;
        presentToday: number;
        absentToday: number;
        weeklyAverage: number;
        monthlyAverage: number;
    };
    academic: {
        totalCourses: number;
        activeCourses: number;
        upcomingExams: number;
        averagePerformance: number;
    };
    financial: {
        totalCollected: number;
        totalDues: number;
        collectionPercentage: number;
        monthlyCollection: number;
    };
    recentActivities: Record<string, any>;
    upcomingEvents: Record<string, any>;
}

export interface Report {
    id: string;
    schoolId: string;
    reportType: ReportType;
    reportName: string;
    description?: string;
    reportFormat: ReportFormat;
    status: ReportStatus;
    parameters?: Record<string, any>;
    startDate?: string;
    endDate?: string;
    fileUrl?: string;
    fileSize?: number;
    generatedBy: string;
    generatedByName?: string;
    generatedAt: string;
    expiresAt?: string;
    downloadCount: number;
    isScheduled: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface AttendanceReportData {
    reportId: string;
    reportType: string;
    period: string;
    startDate: string;
    endDate: string;
    generatedAt: string;
    generatedBy: string;
    summary: {
        totalWorkingDays: number;
        totalStudents: number;
        averageAttendance: number;
        totalPresent: number;
        totalAbsent: number;
        totalLeaves: number;
    };
    classwiseData: Array<{
        className: string;
        totalStudents: number;
        averageAttendance: number;
        present: number;
        absent: number;
    }>;
}

export interface AcademicReportData {
    reportId: string;
    reportType: string;
    academicYear: string;
    generatedAt: string;
    summary: {
        totalStudents: number;
        averageScore: number;
        passPercentage: number;
        toppers: number;
    };
}

export interface FinancialReportData {
    reportId: string;
    reportType: string;
    reportSubType: string;
    period: string;
    generatedAt: string;
    summary: {
        totalExpected: number;
        totalCollected: number;
        totalDues: number;
        collectionPercentage: number;
    };
    paymentMethods: Array<{
        method: string;
        amount: number;
        transactions: number;
        percentage: number;
    }>;
}
