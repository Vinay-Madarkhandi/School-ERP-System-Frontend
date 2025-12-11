'use client';

import { useState } from 'react';
import { useUnreadNotifications, useNotifications, useNotificationMutations } from '@/hooks/use-notifications';
import { NotificationPriority, NotificationStatus } from '@/types/notification';

export default function NotificationCenterPage() {
    const [userId] = useState('sample-user-id');
    const [showAll, setShowAll] = useState(false);

    const { data: unreadNotifications } = useUnreadNotifications(userId);
    const { data: allNotifications } = useNotifications(userId, 0, 50);
    const { markAsRead, markAllAsRead, deleteNotification } = useNotificationMutations();

    const notifications = showAll ? allNotifications : unreadNotifications;

    const getPriorityColor = (priority: NotificationPriority) => {
        switch (priority) {
            case NotificationPriority.URGENT:
                return 'bg-red-100 text-red-800 border-red-300';
            case NotificationPriority.HIGH:
                return 'bg-orange-100 text-orange-800 border-orange-300';
            case NotificationPriority.MEDIUM:
                return 'bg-blue-100 text-blue-800 border-blue-300';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    const getStatusIcon = (status: NotificationStatus) => {
        if (status === NotificationStatus.READ) {
            return '✓';
        }
        return '●';
    };

    const handleMarkAsRead = (notificationId: string) => {
        markAsRead.mutate(notificationId);
    };

    const handleMarkAllAsRead = () => {
        markAllAsRead.mutate(userId);
    };

    const handleDelete = (notificationId: string) => {
        if (confirm('Are you sure you want to delete this notification?')) {
            deleteNotification.mutate(notificationId);
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Notification Center</h1>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                    >
                        {showAll ? 'Show Unread Only' : 'Show All'}
                    </button>
                    <button
                        onClick={handleMarkAllAsRead}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Mark All as Read
                    </button>
                </div>
            </div>

            {!notifications || notifications.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border">
                    <p className="text-gray-500 text-lg">No notifications</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={`bg-white border rounded-lg p-4 ${
                                notification.status !== NotificationStatus.READ ? 'border-l-4 border-l-blue-500' : ''
                            } ${getPriorityColor(notification.priority)}`}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-lg">
                                            {getStatusIcon(notification.status)}
                                        </span>
                                        <h3 className="font-semibold text-lg">{notification.title}</h3>
                                        <span className="px-2 py-1 rounded text-xs bg-white border">
                                            {notification.notificationType}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-white border">
                                            {notification.priority}
                                        </span>
                                    </div>
                                    <p className="text-gray-700 mb-2">{notification.message}</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                        {notification.senderName && (
                                            <span>From: {notification.senderName}</span>
                                        )}
                                        <span>{new Date(notification.createdAt).toLocaleString()}</span>
                                        {notification.readAt && (
                                            <span>Read: {new Date(notification.readAt).toLocaleString()}</span>
                                        )}
                                    </div>
                                    {notification.actionUrl && (
                                        <a
                                            href={notification.actionUrl}
                                            className="inline-block mt-2 text-blue-600 hover:underline"
                                        >
                                            {notification.actionLabel || 'View Details'}
                                        </a>
                                    )}
                                </div>
                                <div className="flex gap-2 ml-4">
                                    {notification.status !== NotificationStatus.READ && (
                                        <button
                                            onClick={() => handleMarkAsRead(notification.id)}
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                        >
                                            Mark Read
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(notification.id)}
                                        className="text-red-600 hover:text-red-800 text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
