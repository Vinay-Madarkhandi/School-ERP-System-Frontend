export enum NotificationType {
    ANNOUNCEMENT = 'ANNOUNCEMENT',
    ASSIGNMENT = 'ASSIGNMENT',
    EXAM = 'EXAM',
    ATTENDANCE = 'ATTENDANCE',
    FEE = 'FEE',
    TRANSPORT = 'TRANSPORT',
    LIBRARY = 'LIBRARY',
    INVENTORY = 'INVENTORY',
    EVENT = 'EVENT',
    ALERT = 'ALERT',
    REMINDER = 'REMINDER',
    MESSAGE = 'MESSAGE',
    SYSTEM = 'SYSTEM',
}

export enum NotificationPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    URGENT = 'URGENT',
}

export enum NotificationStatus {
    PENDING = 'PENDING',
    SENT = 'SENT',
    DELIVERED = 'DELIVERED',
    READ = 'READ',
    FAILED = 'FAILED',
}

export enum DeliveryChannel {
    IN_APP = 'IN_APP',
    EMAIL = 'EMAIL',
    SMS = 'SMS',
    PUSH = 'PUSH',
    WEBSOCKET = 'WEBSOCKET',
}

export interface Notification {
    id: string;
    schoolId: string;
    notificationType: NotificationType;
    priority: NotificationPriority;
    title: string;
    message: string;
    recipientId: string;
    recipientType: string;
    recipientName?: string;
    senderId?: string;
    senderName?: string;
    channels: DeliveryChannel[];
    status: NotificationStatus;
    scheduledAt?: string;
    sentAt?: string;
    deliveredAt?: string;
    readAt?: string;
    actionUrl?: string;
    actionLabel?: string;
    referenceId?: string;
    referenceType?: string;
    metadata?: Record<string, any>;
    createdAt: string;
}

export interface NotificationRequest {
    schoolId: string;
    notificationType: NotificationType;
    priority?: NotificationPriority;
    title: string;
    message: string;
    recipientId: string;
    recipientType: string;
    recipientName?: string;
    recipientEmail?: string;
    recipientPhone?: string;
    senderId?: string;
    senderName?: string;
    channels: DeliveryChannel[];
    scheduledAt?: string;
    actionUrl?: string;
    actionLabel?: string;
    referenceId?: string;
    referenceType?: string;
    metadata?: Record<string, any>;
}

export interface BroadcastNotification {
    id: string;
    schoolId: string;
    title: string;
    message: string;
    notificationType: NotificationType;
    priority: NotificationPriority;
    targetAudience: string[];
    targetClasses?: string[];
    targetSections?: string[];
    channels: DeliveryChannel[];
    scheduledAt?: string;
    sentAt?: string;
    totalRecipients: number;
    successfulCount: number;
    failedCount: number;
    status: NotificationStatus;
    createdBy?: string;
    createdByName?: string;
    metadata?: Record<string, any>;
    createdAt: string;
}

export interface BroadcastNotificationRequest {
    schoolId: string;
    title: string;
    message: string;
    notificationType: NotificationType;
    priority?: NotificationPriority;
    targetAudience: string[];
    targetClasses?: string[];
    targetSections?: string[];
    channels: DeliveryChannel[];
    scheduledAt?: string;
    createdBy?: string;
    createdByName?: string;
    metadata?: Record<string, any>;
}

export interface NotificationPreference {
    id: string;
    schoolId: string;
    userId: string;
    notificationType: NotificationType;
    enabledChannels: DeliveryChannel[];
    isEnabled: boolean;
    quietHoursStart?: string;
    quietHoursEnd?: string;
    metadata?: Record<string, any>;
}

export interface NotificationPreferenceRequest {
    schoolId: string;
    userId: string;
    notificationType: NotificationType;
    enabledChannels: DeliveryChannel[];
    isEnabled?: boolean;
    quietHoursStart?: string;
    quietHoursEnd?: string;
    metadata?: Record<string, any>;
}
