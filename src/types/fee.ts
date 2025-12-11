export enum FeeType {
    TUITION_FEE = 'TUITION_FEE',
    ADMISSION_FEE = 'ADMISSION_FEE',
    ANNUAL_FEE = 'ANNUAL_FEE',
    EXAMINATION_FEE = 'EXAMINATION_FEE',
    LIBRARY_FEE = 'LIBRARY_FEE',
    LABORATORY_FEE = 'LABORATORY_FEE',
    SPORTS_FEE = 'SPORTS_FEE',
    TRANSPORT_FEE = 'TRANSPORT_FEE',
    HOSTEL_FEE = 'HOSTEL_FEE',
    COMPUTER_FEE = 'COMPUTER_FEE',
    ACTIVITY_FEE = 'ACTIVITY_FEE',
    DEVELOPMENT_FEE = 'DEVELOPMENT_FEE',
    SECURITY_DEPOSIT = 'SECURITY_DEPOSIT',
    LATE_FEE = 'LATE_FEE',
    MISCELLANEOUS = 'MISCELLANEOUS',
}

export enum PaymentStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    PARTIAL = 'PARTIAL',
    OVERDUE = 'OVERDUE',
    CANCELLED = 'CANCELLED',
    REFUNDED = 'REFUNDED',
}

export enum PaymentMethod {
    CASH = 'CASH',
    CHEQUE = 'CHEQUE',
    BANK_TRANSFER = 'BANK_TRANSFER',
    CREDIT_CARD = 'CREDIT_CARD',
    DEBIT_CARD = 'DEBIT_CARD',
    UPI = 'UPI',
    NET_BANKING = 'NET_BANKING',
    WALLET = 'WALLET',
    ONLINE_GATEWAY = 'ONLINE_GATEWAY',
}

export interface FeePackage {
    id: string;
    schoolId: string;
    name: string;
    description?: string;
    feeType: FeeType;
    amount: number;
    academicYear?: string;
    classId?: string;
    isMandatory?: boolean;
    isRecurring?: boolean;
    recurrenceFrequency?: string;
    installmentsAllowed?: boolean;
    numberOfInstallments?: number;
    lateFeeApplicable?: boolean;
    lateFeeAmount?: number;
    lateFeePercentage?: number;
    gracePeriodDays?: number;
    isActive?: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface FeePackageRequest {
    schoolId: string;
    name: string;
    description?: string;
    feeType: FeeType;
    amount: number;
    academicYear?: string;
    classId?: string;
    isMandatory?: boolean;
    isRecurring?: boolean;
    recurrenceFrequency?: string;
    installmentsAllowed?: boolean;
    numberOfInstallments?: number;
    lateFeeApplicable?: boolean;
    lateFeeAmount?: number;
    lateFeePercentage?: number;
    gracePeriodDays?: number;
}

export interface FeeAssignment {
    id: string;
    schoolId: string;
    studentId: string;
    feePackageId: string;
    totalAmount: number;
    paidAmount: number;
    balanceAmount: number;
    discountAmount: number;
    discountPercentage?: number;
    discountReason?: string;
    lateFeeAmount: number;
    status: PaymentStatus;
    dueDate?: string;
    isOverdue?: boolean;
    daysOverdue?: number;
    assignedBy?: string;
    assignedAt?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface FeeAssignmentRequest {
    schoolId: string;
    studentId: string;
    feePackageId: string;
    discountAmount?: number;
    discountPercentage?: number;
    discountReason?: string;
    dueDate?: string;
}

export interface Payment {
    id: string;
    schoolId: string;
    studentId: string;
    feeAssignmentId: string;
    transactionId?: string;
    amount: number;
    paymentMethod: PaymentMethod;
    status: PaymentStatus;
    paymentDate?: string;
    referenceNumber?: string;
    chequeNumber?: string;
    chequeDate?: string;
    bankName?: string;
    gatewayTransactionId?: string;
    receiptNumber?: string;
    collectedBy?: string;
    remarks?: string;
    isOnline?: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface PaymentRequest {
    schoolId: string;
    studentId: string;
    feeAssignmentId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    referenceNumber?: string;
    chequeNumber?: string;
    chequeDate?: string;
    bankName?: string;
    remarks?: string;
}

export interface OnlinePaymentRequest {
    studentId: string;
    feeAssignmentId: string;
    amount: number;
    returnUrl?: string;
    cancelUrl?: string;
}

export interface Receipt {
    id: string;
    schoolId: string;
    receiptNumber: string;
    paymentId: string;
    studentId: string;
    amount: number;
    receiptDate: string;
    pdfUrl?: string;
    generatedBy?: string;
    isCancelled?: boolean;
    cancelledAt?: string;
    cancelledBy?: string;
    cancellationReason?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}
