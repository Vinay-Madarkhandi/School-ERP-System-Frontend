export enum BookCategory {
    TEXTBOOK = 'TEXTBOOK',
    REFERENCE = 'REFERENCE',
    FICTION = 'FICTION',
    NON_FICTION = 'NON_FICTION',
    PERIODICAL = 'PERIODICAL',
    JOURNAL = 'JOURNAL',
    MAGAZINE = 'MAGAZINE',
    NEWSPAPER = 'NEWSPAPER',
    ENCYCLOPEDIA = 'ENCYCLOPEDIA',
    DICTIONARY = 'DICTIONARY',
    BIOGRAPHY = 'BIOGRAPHY',
    SCIENCE = 'SCIENCE',
    MATHEMATICS = 'MATHEMATICS',
    HISTORY = 'HISTORY',
    GEOGRAPHY = 'GEOGRAPHY',
    LITERATURE = 'LITERATURE',
    COMPUTER_SCIENCE = 'COMPUTER_SCIENCE',
    ARTS = 'ARTS',
    SPORTS = 'SPORTS',
    GENERAL = 'GENERAL',
}

export enum BookStatus {
    AVAILABLE = 'AVAILABLE',
    ISSUED = 'ISSUED',
    RESERVED = 'RESERVED',
    LOST = 'LOST',
    DAMAGED = 'DAMAGED',
    UNDER_REPAIR = 'UNDER_REPAIR',
    DISCARDED = 'DISCARDED',
}

export enum IssueStatus {
    ISSUED = 'ISSUED',
    RETURNED = 'RETURNED',
    OVERDUE = 'OVERDUE',
    LOST = 'LOST',
    RENEWED = 'RENEWED',
}

export enum ReservationStatus {
    PENDING = 'PENDING',
    FULFILLED = 'FULFILLED',
    CANCELLED = 'CANCELLED',
    EXPIRED = 'EXPIRED',
}

export enum FineStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    WAIVED = 'WAIVED',
    PARTIALLY_PAID = 'PARTIALLY_PAID',
}

export interface Book {
    id: string;
    schoolId: string;
    isbn?: string;
    title: string;
    author?: string;
    publisher?: string;
    publicationYear?: number;
    edition?: string;
    category: BookCategory;
    subject?: string;
    language?: string;
    pages?: number;
    description?: string;
    coverImageUrl?: string;
    shelfLocation?: string;
    rackNumber?: string;
    accessionNumber?: string;
    barcode?: string;
    totalCopies: number;
    availableCopies: number;
    price?: number;
    status: BookStatus;
    tags?: string[];
    metadata?: Record<string, any>;
    addedBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface BookRequest {
    schoolId: string;
    isbn?: string;
    title: string;
    author?: string;
    publisher?: string;
    publicationYear?: number;
    edition?: string;
    category?: BookCategory;
    subject?: string;
    language?: string;
    pages?: number;
    description?: string;
    coverImageUrl?: string;
    shelfLocation?: string;
    rackNumber?: string;
    accessionNumber?: string;
    barcode?: string;
    totalCopies?: number;
    price?: number;
    status?: BookStatus;
    tags?: string[];
    metadata?: Record<string, any>;
}

export interface BookIssue {
    id: string;
    schoolId: string;
    bookId: string;
    bookTitle?: string;
    bookAuthor?: string;
    studentId: string;
    studentName?: string;
    studentRollNumber?: string;
    className?: string;
    issuedBy?: string;
    issuedByName?: string;
    issueDate: string;
    dueDate: string;
    returnDate?: string;
    returnedBy?: string;
    status: IssueStatus;
    renewalCount: number;
    maxRenewals: number;
    remarks?: string;
    conditionOnIssue?: string;
    conditionOnReturn?: string;
    isOverdue?: boolean;
    daysOverdue?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface BookIssueRequest {
    schoolId: string;
    bookId: string;
    studentId: string;
    studentName?: string;
    studentRollNumber?: string;
    className?: string;
    issuedBy?: string;
    issuedByName?: string;
    dueDate?: string;
    conditionOnIssue?: string;
    remarks?: string;
    metadata?: Record<string, any>;
}

export interface BookReturnRequest {
    issueId: string;
    returnedBy?: string;
    conditionOnReturn?: string;
    remarks?: string;
}

export interface BookReservation {
    id: string;
    schoolId: string;
    bookId: string;
    bookTitle?: string;
    studentId: string;
    studentName?: string;
    reservationDate: string;
    expiryDate?: string;
    status: ReservationStatus;
    fulfilledDate?: string;
    notificationSent?: boolean;
    queuePosition?: number;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface BookReservationRequest {
    schoolId: string;
    bookId: string;
    studentId: string;
    studentName?: string;
    metadata?: Record<string, any>;
}

export interface LibraryFine {
    id: string;
    schoolId: string;
    bookIssueId: string;
    studentId: string;
    studentName?: string;
    fineAmount: number;
    paidAmount: number;
    pendingAmount: number;
    fineReason?: string;
    daysOverdue?: number;
    finePerDay?: number;
    status: FineStatus;
    paymentDate?: string;
    paymentMethod?: string;
    paymentReference?: string;
    waivedBy?: string;
    waivedReason?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}
