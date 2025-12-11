export enum TicketStatus {
    OPEN = 'OPEN',
    IN_PROGRESS = 'IN_PROGRESS',
    PENDING = 'PENDING',
    RESOLVED = 'RESOLVED',
    CLOSED = 'CLOSED',
    REOPENED = 'REOPENED',
    CANCELLED = 'CANCELLED',
}

export enum TicketPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    URGENT = 'URGENT',
    CRITICAL = 'CRITICAL',
}

export enum TicketType {
    BUG = 'BUG',
    FEATURE_REQUEST = 'FEATURE_REQUEST',
    SUPPORT = 'SUPPORT',
    INQUIRY = 'INQUIRY',
    COMPLAINT = 'COMPLAINT',
    SUGGESTION = 'SUGGESTION',
    TECHNICAL = 'TECHNICAL',
    ADMINISTRATIVE = 'ADMINISTRATIVE',
    OTHER = 'OTHER',
}

export interface Ticket {
    id: string;
    schoolId: string;
    ticketNumber: string;
    title: string;
    description: string;
    ticketType: TicketType;
    priority: TicketPriority;
    status: TicketStatus;
    category?: string;
    tags?: string[];
    reporterId: string;
    reporterName?: string;
    reporterEmail?: string;
    reporterPhone?: string;
    assignedToId?: string;
    assignedToName?: string;
    assignedById?: string;
    assignedAt?: string;
    department?: string;
    relatedEntityType?: string;
    relatedEntityId?: string;
    dueDate?: string;
    resolvedAt?: string;
    resolvedById?: string;
    resolutionNotes?: string;
    closedAt?: string;
    closedById?: string;
    reopenedAt?: string;
    reopenedById?: string;
    reopenedReason?: string;
    estimatedHours?: number;
    actualHours?: number;
    attachments?: string[];
    watchers?: string[];
    isEscalated: boolean;
    escalatedAt?: string;
    escalatedToId?: string;
    slaDueDate?: string;
    isOverdue: boolean;
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface TicketRequest {
    schoolId: string;
    title: string;
    description: string;
    ticketType: TicketType;
    priority?: TicketPriority;
    category?: string;
    tags?: string[];
    reporterId: string;
    reporterName?: string;
    reporterEmail?: string;
    reporterPhone?: string;
    assignedToId?: string;
    assignedToName?: string;
    department?: string;
    relatedEntityType?: string;
    relatedEntityId?: string;
    dueDate?: string;
    estimatedHours?: number;
    attachments?: string[];
    watchers?: string[];
    metadata?: Record<string, any>;
}

export interface TicketComment {
    id: string;
    ticketId: string;
    commentText: string;
    commenterId: string;
    commenterName?: string;
    isInternal: boolean;
    attachments?: string[];
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface TicketCommentRequest {
    ticketId: string;
    commentText: string;
    commenterId: string;
    commenterName?: string;
    isInternal?: boolean;
    attachments?: string[];
    metadata?: Record<string, any>;
}

export interface ResolveTicketRequest {
    resolutionNotes: string;
    actualHours?: number;
}
