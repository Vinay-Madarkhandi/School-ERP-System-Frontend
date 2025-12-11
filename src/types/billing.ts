export enum SessionStatus {
    OPEN = 'OPEN',
    CLOSED = 'CLOSED',
    SUSPENDED = 'SUSPENDED',
}

export enum BillStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    CANCELLED = 'CANCELLED',
    REFUNDED = 'REFUNDED',
}

export enum ItemCategory {
    STATIONERY = 'STATIONERY',
    BOOKS = 'BOOKS',
    UNIFORM = 'UNIFORM',
    SPORTS = 'SPORTS',
    FOOD = 'FOOD',
    BEVERAGES = 'BEVERAGES',
    ACCESSORIES = 'ACCESSORIES',
    ELECTRONICS = 'ELECTRONICS',
    MISCELLANEOUS = 'MISCELLANEOUS',
}

export interface BillingSession {
    id: string;
    schoolId: string;
    sessionNumber: string;
    counterName?: string;
    openedBy: string;
    openedAt: string;
    closedBy?: string;
    closedAt?: string;
    status: SessionStatus;
    openingCash: number;
    closingCash: number;
    totalSales: number;
    totalBills: number;
    cashSales: number;
    cardSales: number;
    upiSales: number;
    expectedCash: number;
    cashDifference: number;
    remarks?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface SessionRequest {
    schoolId: string;
    counterName?: string;
    openingCash?: number;
}

export interface SessionCloseRequest {
    closingCash: number;
    remarks?: string;
}

export interface BillingItem {
    id: string;
    schoolId: string;
    itemCode: string;
    name: string;
    description?: string;
    category: ItemCategory;
    price: number;
    cost?: number;
    stockQuantity: number;
    minStockLevel: number;
    isActive: boolean;
    barcode?: string;
    unit?: string;
    taxPercentage: number;
    imageUrl?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface ItemRequest {
    schoolId: string;
    itemCode: string;
    name: string;
    description?: string;
    category: ItemCategory;
    price: number;
    cost?: number;
    stockQuantity?: number;
    minStockLevel?: number;
    barcode?: string;
    unit?: string;
    taxPercentage?: number;
    imageUrl?: string;
}

export interface Bill {
    id: string;
    schoolId: string;
    sessionId: string;
    billNumber: string;
    customerName?: string;
    customerPhone?: string;
    studentId?: string;
    subtotal: number;
    taxAmount: number;
    discountAmount: number;
    discountPercentage: number;
    totalAmount: number;
    paidAmount: number;
    changeAmount: number;
    paymentMethod?: string;
    status: BillStatus;
    paymentReference?: string;
    billedBy: string;
    billedAt: string;
    paidAt?: string;
    items: BillItem[];
    remarks?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface BillItem {
    id: string;
    itemId: string;
    itemName: string;
    itemCode?: string;
    quantity: number;
    unitPrice: number;
    taxPercentage: number;
    taxAmount: number;
    discountAmount: number;
    lineTotal: number;
}

export interface BillRequest {
    schoolId: string;
    sessionId: string;
    customerName?: string;
    customerPhone?: string;
    studentId?: string;
    items: BillItemRequest[];
    discountPercentage?: number;
    remarks?: string;
}

export interface BillItemRequest {
    itemId: string;
    quantity: number;
}

export interface PaymentRequest {
    paymentMethod: string;
    paidAmount: number;
    paymentReference?: string;
}

export interface DailyReport {
    reportDate: string;
    totalSessions: number;
    totalBills: number;
    totalSales: number;
    cashSales: number;
    cardSales: number;
    upiSales: number;
    totalOpeningCash: number;
    totalClosingCash: number;
    totalCashDifference: number;
    averageBillValue: number;
}
