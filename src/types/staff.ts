import { BloodGroup } from './student';

export enum Department {
    ADMINISTRATION = 'ADMINISTRATION',
    ACADEMICS = 'ACADEMICS',
    SCIENCE = 'SCIENCE',
    MATHEMATICS = 'MATHEMATICS',
    ENGLISH = 'ENGLISH',
    SOCIAL_STUDIES = 'SOCIAL_STUDIES',
    LANGUAGES = 'LANGUAGES',
    ARTS = 'ARTS',
    PHYSICAL_EDUCATION = 'PHYSICAL_EDUCATION',
    MUSIC = 'MUSIC',
    LIBRARY = 'LIBRARY',
    IT_COMPUTER = 'IT_COMPUTER',
    ACCOUNTS_FINANCE = 'ACCOUNTS_FINANCE',
    HR = 'HR',
    TRANSPORT = 'TRANSPORT',
    MAINTENANCE = 'MAINTENANCE',
    SECURITY = 'SECURITY',
    MEDICAL = 'MEDICAL',
    COUNSELING = 'COUNSELING',
    HOSTEL = 'HOSTEL',
}

export enum Designation {
    PRINCIPAL = 'PRINCIPAL',
    VICE_PRINCIPAL = 'VICE_PRINCIPAL',
    HEAD_OF_DEPARTMENT = 'HEAD_OF_DEPARTMENT',
    SENIOR_TEACHER = 'SENIOR_TEACHER',
    TEACHER = 'TEACHER',
    ASSISTANT_TEACHER = 'ASSISTANT_TEACHER',
    PGT = 'PGT',
    TGT = 'TGT',
    PRT = 'PRT',
    LIBRARIAN = 'LIBRARIAN',
    ASSISTANT_LIBRARIAN = 'ASSISTANT_LIBRARIAN',
    LAB_ASSISTANT = 'LAB_ASSISTANT',
    SPORTS_INSTRUCTOR = 'SPORTS_INSTRUCTOR',
    COUNSELOR = 'COUNSELOR',
    ACCOUNTANT = 'ACCOUNTANT',
    CLERK = 'CLERK',
    RECEPTIONIST = 'RECEPTIONIST',
    ADMIN_OFFICER = 'ADMIN_OFFICER',
    HR_MANAGER = 'HR_MANAGER',
    IT_ADMINISTRATOR = 'IT_ADMINISTRATOR',
    TRANSPORT_MANAGER = 'TRANSPORT_MANAGER',
    DRIVER = 'DRIVER',
    SECURITY_GUARD = 'SECURITY_GUARD',
    NURSE = 'NURSE',
    DOCTOR = 'DOCTOR',
    HOSTEL_WARDEN = 'HOSTEL_WARDEN',
    MAINTENANCE_STAFF = 'MAINTENANCE_STAFF',
    PEON = 'PEON',
    COOK = 'COOK',
    CLEANER = 'CLEANER',
}

export enum EmploymentType {
    FULL_TIME = 'FULL_TIME',
    PART_TIME = 'PART_TIME',
    CONTRACT = 'CONTRACT',
    TEMPORARY = 'TEMPORARY',
    INTERN = 'INTERN',
    VISITING = 'VISITING',
}

export enum StaffStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    ON_LEAVE = 'ON_LEAVE',
    SUSPENDED = 'SUSPENDED',
    TERMINATED = 'TERMINATED',
    RESIGNED = 'RESIGNED',
    RETIRED = 'RETIRED',
}

export interface Staff {
    id: string;
    schoolId: string;
    userId?: string;
    employeeId: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    email: string;
    phoneNumber?: string;
    alternatePhone?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    department: Department;
    designation: Designation;
    employmentType: EmploymentType;
    dateOfJoining?: string;
    dateOfLeaving?: string;
    qualification?: string;
    specialization?: string;
    experienceYears?: number;
    previousOrganization?: string;
    subjectsTaught?: string;
    classesAssigned?: string;
    photoUrl?: string;
    resumeUrl?: string;
    idProofUrl?: string;
    certificatesUrl?: string;
    basicSalary?: number;
    allowances?: number;
    deductions?: number;
    netSalary?: number;
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    panNumber?: string;
    aadharNumber?: string;
    pfNumber?: string;
    esiNumber?: string;
    status: StaffStatus;
    isClassTeacher?: boolean;
    classTeacherOf?: string;
    isHod?: boolean;
    reportingTo?: string;
    leavesAllocated?: number;
    leavesTaken?: number;
    leavesBalance?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface StaffCreateRequest {
    schoolId: string;
    userId?: string;
    employeeId: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    email: string;
    phoneNumber?: string;
    alternatePhone?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    department: Department;
    designation: Designation;
    employmentType: EmploymentType;
    dateOfJoining?: string;
    qualification?: string;
    specialization?: string;
    experienceYears?: number;
    previousOrganization?: string;
    subjectsTaught?: string;
    classesAssigned?: string;
    basicSalary?: number;
    allowances?: number;
    deductions?: number;
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    panNumber?: string;
    aadharNumber?: string;
    pfNumber?: string;
    esiNumber?: string;
    isClassTeacher?: boolean;
    classTeacherOf?: string;
    isHod?: boolean;
    reportingTo?: string;
    leavesAllocated?: number;
    metadata?: Record<string, any>;
}

export interface StaffUpdateRequest {
    firstName?: string;
    lastName?: string;
    middleName?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: BloodGroup;
    nationality?: string;
    religion?: string;
    email?: string;
    phoneNumber?: string;
    alternatePhone?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    department?: Department;
    designation?: Designation;
    employmentType?: EmploymentType;
    dateOfLeaving?: string;
    qualification?: string;
    specialization?: string;
    experienceYears?: number;
    subjectsTaught?: string;
    classesAssigned?: string;
    basicSalary?: number;
    allowances?: number;
    deductions?: number;
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    panNumber?: string;
    aadharNumber?: string;
    pfNumber?: string;
    esiNumber?: string;
    status?: StaffStatus;
    isClassTeacher?: boolean;
    classTeacherOf?: string;
    isHod?: boolean;
    reportingTo?: string;
    leavesAllocated?: number;
    leavesTaken?: number;
    metadata?: Record<string, any>;
}
