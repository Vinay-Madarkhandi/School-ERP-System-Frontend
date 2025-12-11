'use client';

import { useState } from 'react';
import { useBroadcastNotifications, useNotificationMutations } from '@/hooks/use-notifications';
import {
    BroadcastNotificationRequest,
    NotificationType,
    NotificationPriority,
    DeliveryChannel,
} from '@/types/notification';

export default function BroadcastPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: broadcasts, isLoading } = useBroadcastNotifications(schoolId);
    const { createBroadcast, isCreatingBroadcast } = useNotificationMutations();

    const [formData, setFormData] = useState<BroadcastNotificationRequest>({
        schoolId: schoolId,
        title: '',
        message: '',
        notificationType: NotificationType.ANNOUNCEMENT,
        priority: NotificationPriority.MEDIUM,
        targetAudience: ['ALL'],
        channels: [DeliveryChannel.IN_APP, DeliveryChannel.EMAIL],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createBroadcast.mutate(formData, {
            onSuccess: () => {
                alert('Broadcast created successfully!');
                setShowCreateModal(false);
                setFormData({
                    schoolId: schoolId,
                    title: '',
                    message: '',
                    notificationType: NotificationType.ANNOUNCEMENT,
                    priority: NotificationPriority.MEDIUM,
                    targetAudience: ['ALL'],
                    channels: [DeliveryChannel.IN_APP, DeliveryChannel.EMAIL],
                });
            },
        });
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Broadcast Notifications</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Create Broadcast
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading broadcasts...</div>
            ) : (
                <div className="space-y-4">
                    {broadcasts?.map((broadcast) => (
                        <div key={broadcast.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="text-xl font-semibold">{broadcast.title}</h3>
                                    <div className="flex gap-2 mt-2">
                                        <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                                            {broadcast.notificationType}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
                                            {broadcast.priority}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                                            {broadcast.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right text-sm text-gray-500">
                                    <p>Created: {new Date(broadcast.createdAt).toLocaleString()}</p>
                                    {broadcast.sentAt && <p>Sent: {new Date(broadcast.sentAt).toLocaleString()}</p>}
                                </div>
                            </div>
                            <p className="text-gray-700 mb-3">{broadcast.message}</p>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Target:</span>{' '}
                                    {broadcast.targetAudience.join(', ')}
                                </div>
                                <div>
                                    <span className="font-medium">Channels:</span> {broadcast.channels.join(', ')}
                                </div>
                                <div>
                                    <span className="font-medium">Recipients:</span> {broadcast.totalRecipients} (
                                    {broadcast.successfulCount} sent, {broadcast.failedCount} failed)
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Create Broadcast Notification</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Message *</label>
                                <textarea
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={4}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={formData.notificationType}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                notificationType: e.target.value as NotificationType,
                                            })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(NotificationType).map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                priority: e.target.value as NotificationPriority,
                                            })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(NotificationPriority).map((priority) => (
                                            <option key={priority} value={priority}>
                                                {priority}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Target Audience</label>
                                <div className="space-y-2">
                                    {['ALL', 'STUDENTS', 'PARENTS', 'TEACHERS', 'STAFF'].map((audience) => (
                                        <label key={audience} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={formData.targetAudience.includes(audience)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setFormData({
                                                            ...formData,
                                                            targetAudience: [...formData.targetAudience, audience],
                                                        });
                                                    } else {
                                                        setFormData({
                                                            ...formData,
                                                            targetAudience: formData.targetAudience.filter(
                                                                (a) => a !== audience
                                                            ),
                                                        });
                                                    }
                                                }}
                                                className="mr-2"
                                            />
                                            {audience}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Delivery Channels</label>
                                <div className="space-y-2">
                                    {Object.values(DeliveryChannel).map((channel) => (
                                        <label key={channel} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={formData.channels.includes(channel)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setFormData({
                                                            ...formData,
                                                            channels: [...formData.channels, channel],
                                                        });
                                                    } else {
                                                        setFormData({
                                                            ...formData,
                                                            channels: formData.channels.filter((c) => c !== channel),
                                                        });
                                                    }
                                                }}
                                                className="mr-2"
                                            />
                                            {channel}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-4 py-2 border rounded hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isCreatingBroadcast}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingBroadcast ? 'Creating...' : 'Create Broadcast'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
