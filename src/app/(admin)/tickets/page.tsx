'use client';

import { useState } from 'react';
import { useTickets, useTicketMutations } from '@/hooks/use-tickets';
import { TicketRequest, TicketType, TicketPriority, TicketStatus } from '@/types/ticket';

export default function TicketsPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: tickets, isLoading } = useTickets(schoolId);
    const { createTicket, updateStatus, isCreatingTicket } = useTicketMutations();

    const [formData, setFormData] = useState<TicketRequest>({
        schoolId: schoolId,
        title: '',
        description: '',
        ticketType: TicketType.SUPPORT,
        priority: TicketPriority.MEDIUM,
        reporterId: 'user-id',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createTicket.mutate(
            { data: formData, createdBy: 'user-id' },
            {
                onSuccess: () => {
                    alert('Ticket created successfully!');
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        title: '',
                        description: '',
                        ticketType: TicketType.SUPPORT,
                        priority: TicketPriority.MEDIUM,
                        reporterId: 'user-id',
                    });
                },
            }
        );
    };

    const getStatusColor = (status: TicketStatus) => {
        switch (status) {
            case TicketStatus.OPEN:
                return 'bg-blue-100 text-blue-800';
            case TicketStatus.IN_PROGRESS:
                return 'bg-yellow-100 text-yellow-800';
            case TicketStatus.RESOLVED:
                return 'bg-green-100 text-green-800';
            case TicketStatus.CLOSED:
                return 'bg-gray-100 text-gray-800';
            case TicketStatus.CANCELLED:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getPriorityColor = (priority: TicketPriority) => {
        switch (priority) {
            case TicketPriority.CRITICAL:
                return 'bg-red-100 text-red-800';
            case TicketPriority.URGENT:
                return 'bg-orange-100 text-orange-800';
            case TicketPriority.HIGH:
                return 'bg-yellow-100 text-yellow-800';
            case TicketPriority.MEDIUM:
                return 'bg-blue-100 text-blue-800';
            case TicketPriority.LOW:
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Ticket System</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Create Ticket
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading tickets...</div>
            ) : (
                <div className="space-y-4">
                    {tickets?.map((ticket) => (
                        <div key={ticket.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-gray-500 font-mono text-sm">
                                            {ticket.ticketNumber}
                                        </span>
                                        <h3 className="text-xl font-semibold">{ticket.title}</h3>
                                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(ticket.status)}`}>
                                            {ticket.status}
                                        </span>
                                        <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(ticket.priority)}`}>
                                            {ticket.priority}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
                                            {ticket.ticketType.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-3">{ticket.description}</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-700">
                                        <div>
                                            <span className="font-medium">Reporter:</span> {ticket.reporterName || 'N/A'}
                                        </div>
                                        <div>
                                            <span className="font-medium">Assigned:</span> {ticket.assignedToName || 'Unassigned'}
                                        </div>
                                        {ticket.dueDate && (
                                            <div>
                                                <span className="font-medium">Due:</span> {ticket.dueDate}
                                            </div>
                                        )}
                                        {ticket.category && (
                                            <div>
                                                <span className="font-medium">Category:</span> {ticket.category}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                                        View
                                    </button>
                                    {ticket.status === TicketStatus.OPEN && (
                                        <button
                                            onClick={() =>
                                                updateStatus.mutate({ id: ticket.id, status: TicketStatus.IN_PROGRESS })
                                            }
                                            className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
                                        >
                                            Start
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Create Ticket</h2>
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
                                <label className="block text-sm font-medium mb-1">Description *</label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={4}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={formData.ticketType}
                                        onChange={(e) =>
                                            setFormData({ ...formData, ticketType: e.target.value as TicketType })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(TicketType).map((type) => (
                                            <option key={type} value={type}>
                                                {type.replace('_', ' ')}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) =>
                                            setFormData({ ...formData, priority: e.target.value as TicketPriority })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(TicketPriority).map((priority) => (
                                            <option key={priority} value={priority}>
                                                {priority}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Category</label>
                                <input
                                    type="text"
                                    value={formData.category || ''}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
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
                                    disabled={isCreatingTicket}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingTicket ? 'Creating...' : 'Create Ticket'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
