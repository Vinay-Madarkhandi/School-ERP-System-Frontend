'use client';

import { useState } from 'react';
import { usePTAMeetings, usePTAMutations } from '@/hooks/use-pta';
import { PTAMeetingRequest, MeetingType, MeetingStatus } from '@/types/pta';

export default function PTAMeetingsPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: meetings, isLoading } = usePTAMeetings(schoolId);
    const { createMeeting, deleteMeeting, isCreatingMeeting } = usePTAMutations();

    const [formData, setFormData] = useState<PTAMeetingRequest>({
        schoolId: schoolId,
        meetingTitle: '',
        meetingType: MeetingType.GENERAL,
        meetingDate: '',
        startTime: '',
        endTime: '',
        isVirtual: false,
        isMandatory: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createMeeting.mutate(
            { data: formData, createdBy: 'admin-id' },
            {
                onSuccess: () => {
                    alert('Meeting created successfully!');
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        meetingTitle: '',
                        meetingType: MeetingType.GENERAL,
                        meetingDate: '',
                        startTime: '',
                        endTime: '',
                        isVirtual: false,
                        isMandatory: false,
                    });
                },
            }
        );
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this meeting?')) {
            deleteMeeting.mutate(id);
        }
    };

    const getStatusColor = (status: MeetingStatus) => {
        switch (status) {
            case MeetingStatus.SCHEDULED:
                return 'bg-blue-100 text-blue-800';
            case MeetingStatus.IN_PROGRESS:
                return 'bg-yellow-100 text-yellow-800';
            case MeetingStatus.COMPLETED:
                return 'bg-green-100 text-green-800';
            case MeetingStatus.CANCELLED:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">PTA Meetings</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Schedule Meeting
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading meetings...</div>
            ) : (
                <div className="space-y-4">
                    {meetings?.map((meeting) => (
                        <div key={meeting.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-semibold">{meeting.meetingTitle}</h3>
                                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(meeting.status)}`}>
                                            {meeting.status}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
                                            {meeting.meetingType}
                                        </span>
                                        {meeting.isVirtual && (
                                            <span className="px-2 py-1 rounded text-xs bg-cyan-100 text-cyan-800">
                                                Virtual
                                            </span>
                                        )}
                                    </div>
                                    {meeting.description && (
                                        <p className="text-gray-600 mb-3">{meeting.description}</p>
                                    )}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-700">
                                        <div>
                                            <span className="font-medium">Date:</span> {meeting.meetingDate}
                                        </div>
                                        <div>
                                            <span className="font-medium">Time:</span> {meeting.startTime} - {meeting.endTime}
                                        </div>
                                        {meeting.venue && (
                                            <div>
                                                <span className="font-medium">Venue:</span> {meeting.venue}
                                            </div>
                                        )}
                                        <div>
                                            <span className="font-medium">Attendance:</span> {meeting.totalAttended}/{meeting.totalInvitees}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                                        View
                                    </button>
                                    <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700">
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(meeting.id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Schedule PTA Meeting</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Meeting Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.meetingTitle}
                                    onChange={(e) => setFormData({ ...formData, meetingTitle: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Meeting Type</label>
                                    <select
                                        value={formData.meetingType}
                                        onChange={(e) =>
                                            setFormData({ ...formData, meetingType: e.target.value as MeetingType })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(MeetingType).map((type) => (
                                            <option key={type} value={type}>
                                                {type.replace('_', ' ')}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Meeting Date *</label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.meetingDate}
                                        onChange={(e) => setFormData({ ...formData, meetingDate: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Start Time *</label>
                                    <input
                                        type="time"
                                        required
                                        value={formData.startTime}
                                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">End Time *</label>
                                    <input
                                        type="time"
                                        required
                                        value={formData.endTime}
                                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Venue</label>
                                <input
                                    type="text"
                                    value={formData.venue || ''}
                                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>

                            <div className="flex gap-4">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.isVirtual}
                                        onChange={(e) => setFormData({ ...formData, isVirtual: e.target.checked })}
                                        className="mr-2"
                                    />
                                    Virtual Meeting
                                </label>

                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.isMandatory}
                                        onChange={(e) => setFormData({ ...formData, isMandatory: e.target.checked })}
                                        className="mr-2"
                                    />
                                    Mandatory Attendance
                                </label>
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
                                    disabled={isCreatingMeeting}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingMeeting ? 'Creating...' : 'Schedule Meeting'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
