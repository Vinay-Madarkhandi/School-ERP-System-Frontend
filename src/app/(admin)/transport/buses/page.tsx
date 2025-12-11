'use client';

import { useState } from 'react';
import { useBuses, useTransportMutations } from '@/hooks/use-transport';
import { BusRequest, BusStatus } from '@/types/transport';

export default function BusesPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: buses, isLoading } = useBuses(schoolId);
    const { createBus, deleteBus, isCreatingBus } = useTransportMutations();

    const [formData, setFormData] = useState<BusRequest>({
        schoolId: schoolId,
        busNumber: '',
        registrationNumber: '',
        busName: '',
        capacity: 40,
        driverName: '',
        driverPhone: '',
        conductorName: '',
        conductorPhone: '',
        status: BusStatus.ACTIVE,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createBus.mutate(
            {
                data: formData,
                createdBy: 'admin-id',
            },
            {
                onSuccess: () => {
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        busNumber: '',
                        registrationNumber: '',
                        busName: '',
                        capacity: 40,
                        driverName: '',
                        driverPhone: '',
                        conductorName: '',
                        conductorPhone: '',
                        status: BusStatus.ACTIVE,
                    });
                },
            }
        );
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this bus?')) {
            deleteBus.mutate(id);
        }
    };

    const getStatusColor = (status: BusStatus) => {
        switch (status) {
            case BusStatus.ACTIVE:
                return 'bg-green-100 text-green-800';
            case BusStatus.INACTIVE:
                return 'bg-gray-100 text-gray-800';
            case BusStatus.MAINTENANCE:
                return 'bg-yellow-100 text-yellow-800';
            case BusStatus.OUT_OF_SERVICE:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Bus Management</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Add Bus
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading buses...</div>
            ) : (
                <div className="grid gap-4">
                    {buses?.map((bus) => (
                        <div key={bus.id} className="bg-white border rounded-lg p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold mb-2">
                                        {bus.busName || bus.busNumber}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                                        <span>Bus Number: {bus.busNumber}</span>
                                        <span>Registration: {bus.registrationNumber}</span>
                                        <span>Capacity: {bus.capacity}</span>
                                        <span>
                                            Occupancy: {bus.currentOccupancy}/{bus.capacity}
                                        </span>
                                        {bus.driverName && <span>Driver: {bus.driverName}</span>}
                                        {bus.driverPhone && <span>Phone: {bus.driverPhone}</span>}
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(bus.status)}`}>
                                    {bus.status}
                                </span>
                            </div>

                            <div className="flex gap-2">
                                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                                    Track Location
                                </button>
                                <button className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(bus.id)}
                                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Add New Bus</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Bus Number *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.busNumber}
                                        onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Registration Number *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.registrationNumber}
                                        onChange={(e) =>
                                            setFormData({ ...formData, registrationNumber: e.target.value })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Bus Name</label>
                                <input
                                    type="text"
                                    value={formData.busName}
                                    onChange={(e) => setFormData({ ...formData, busName: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Capacity *</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.capacity}
                                    onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Driver Name</label>
                                    <input
                                        type="text"
                                        value={formData.driverName}
                                        onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Driver Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.driverPhone}
                                        onChange={(e) => setFormData({ ...formData, driverPhone: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Conductor Name</label>
                                    <input
                                        type="text"
                                        value={formData.conductorName}
                                        onChange={(e) => setFormData({ ...formData, conductorName: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Conductor Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.conductorPhone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, conductorPhone: e.target.value })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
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
                                    disabled={isCreatingBus}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingBus ? 'Adding...' : 'Add Bus'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
