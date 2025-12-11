export enum ExamType {
    UNIT_TEST = 'UNIT_TEST',
    MIDTERM = 'MIDTERM',
    FINAL = 'FINAL',
    QUARTERLY = 'QUARTERLY',
    HALF_YEARLY = 'HALF_YEARLY',
    ANNUAL = 'ANNUAL',
    PRACTICAL = 'PRACTICAL',
    ORAL = 'ORAL',
    ASSIGNMENT = 'ASSIGNMENT',
    PROJECT = 'PROJECT',
    INTERNAL = 'INTERNAL',
    EXTERNAL = 'EXTERNAL',
    MOCK = 'MOCK',
    ENTRANCE = 'ENTRANCE',
}

export enum GradeType {
    A_PLUS = 'A_PLUS',
    A = 'A',
    A_MINUS = 'A_MINUS',
    B_PLUS = 'B_PLUS',
    B = 'B',
    B_MINUS = 'B_MINUS',
    C_PLUS = 'C_PLUS',
    C = 'C',
    C_MINUS = 'C_MINUS',
    D = 'D',
    E = 'E',
    F = 'F',
    PASS = 'PASS',
    FAIL = 'FAIL',
    DISTINCTION = 'DISTINCTION',
    FIRST_CLASS = 'FIRST_CLASS',
    SECOND_CLASS = 'SECOND_CLASS',
    THIRD_CLASS = 'THIRD_CLASS',
    OUTSTANDING = 'OUTSTANDING',
    EXCELLENT = 'EXCELLENT',
    VERY_GOOD = 'VERY_GOOD',
    GOOD = 'GOOD',
    SATISFACTORY = 'SATISFACTORY',
    NEEDS_IMPROVEMENT = 'NEEDS_IMPROVEMENT',
}

export enum ResultStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    PUBLISHED = 'PUBLISHED',
    WITHHELD = 'WITHHELD',
    CANCELLED = 'CANCELLED',
    UNDER_REVIEW = 'UNDER_REVIEW',
    FINALIZED = 'FINALIZED',
}

export interface Exam {
    id: string;
    schoolId: string;
    examName: string;
    examCode?: string;
    examType: ExamType;
    subjectId?: string;
    subjectName: string;
    classId?: string;
    className: string;
    academicYear: string;
    semester?: string;
    totalMarks: number;
    passingMarks: number;
    examDate?: string;
    startTime?: string;
    endTime?: string;
    duration?: number;
    instructions?: string;
    syllabus?: string;
    isPublished: boolean;
    publishedAt?: string;
    publishedBy?: string;
    gradeType: GradeType;
    gradeConfig?: Record<string, any>;
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ExamRequest {
    schoolId: string;
    examName: string;
    examCode?: string;
    examType: ExamType;
    subjectId?: string;
    subjectName: string;
    classId?: string;
    className: string;
    academicYear: string;
    semester?: string;
    totalMarks: number;
    passingMarks: number;
    examDate?: string;
    startTime?: string;
    endTime?: string;
    duration?: number;
    instructions?: string;
    syllabus?: string;
    gradeType: GradeType;
    gradeConfig?: Record<string, any>;
}

export interface ExamMarks {
    id: string;
    examId: string;
    studentId: string;
    studentName?: string;
    rollNumber?: string;
    marksObtained: number;
    totalMarks: number;
    percentage: number;
    grade?: string;
    remarks?: string;
    isAbsent: boolean;
    enteredBy?: string;
    enteredAt?: string;
    verifiedBy?: string;
    verifiedAt?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface MarksEntryRequest {
    examId: string;
    studentId: string;
    marksObtained: number;
    isAbsent?: boolean;
    remarks?: string;
}

export interface BulkMarksEntryRequest {
    examId: string;
    marks: Array<{
        studentId: string;
        marksObtained: number;
        isAbsent?: boolean;
        remarks?: string;
    }>;
}

export interface Result {
    id: string;
    examId: string;
    studentId: string;
    studentName?: string;
    rollNumber?: string;
    className?: string;
    subjectName?: string;
    marksObtained: number;
    totalMarks: number;
    percentage: number;
    grade?: string;
    gpa?: number;
    status: ResultStatus;
    rank?: number;
    classRank?: number;
    remarks?: string;
    isPublished: boolean;
    publishedAt?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface ExamStatistics {
    examId: string;
    totalStudents: number;
    presentStudents: number;
    absentStudents: number;
    passedStudents: number;
    failedStudents: number;
    averageMarks: number;
    averagePercentage: number;
    highestMarks: number;
    lowestMarks: number;
    medianMarks: number;
    standardDeviation: number;
    gradeDistribution?: Record<string, number>;
}
