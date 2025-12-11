'use client';

import { useState } from 'react';
import { useMaintenanceSchedules, useAssets, useInventoryMutations } from '@/hooks/use-inventory';
import { MaintenanceScheduleRequest, MaintenanceType, MaintenanceStatus } from '@/types/inventory';

export default function MaintenancePage() {
    const [schoolId] = useState('sample-school-id');
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    const { data: maintenanceSchedules, isLoading } = useMaintenanceSchedules(schoolId);
    const { data: assets } = useAssets(schoolId);
    const { scheduleMaintenance, updateMaintenanceStatus, isSchedulingMaintenance } = useInventoryMutations();

    const [scheduleForm, setScheduleForm] = useState<MaintenanceScheduleRequest>({
        schoolId: schoolId,
        assetId: '',
        maintenanceType: MaintenanceType.PREVENTIVE,
        title: '',
        scheduledDate: '',
    });

    const handleSchedule = (e: React.FormEvent) => {
        e.preventDefault();
        scheduleMaintenance.mutate(
            { data: scheduleForm, createdBy: 'admin-id' },
            {
                onSuccess: () => {
                    alert('Maintenance scheduled successfully!');
                    setShowScheduleModal(false);
                    setScheduleForm({
                        schoolId: schoolId,
                        assetId: '',
                        maintenanceType: MaintenanceType.PREVENTIVE,
                        title: '',
                        scheduledDate: '',
                    });
                },
            }
        );
    };

    const handleUpdateStatus = (maintenanceId: string, newStatus: MaintenanceStatus) => {
        updateMaintenanceStatus.mutate(
            { id: maintenanceId, status: newStatus },
            {
                onSuccess: () => {
                    alert('Status updated successfully!');
                },
            }
        );
    };

    const getStatusColor = (status: MaintenanceStatus) => {
        switch (status) {
            case MaintenanceStatus.SCHEDULED:
                return 'bg-blue-100 text-blue-800';
            case MaintenanceStatus.IN_PROGRESS:
                return 'bg-yellow-100 text-yellow-800';
            case MaintenanceStatus.COMPLETED:
                return 'bg-green-100 text-green-800';
            case MaintenanceStatus.OVERDUE:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Maintenance Tracker</h1>
                <button
                    onClick={() => setShowScheduleModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Schedule Maintenance
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading maintenance schedules...</div>
            ) : (
                <div className="space-y-4">
                    {maintenanceSchedules?.map((maintenance) => (
                        <div key={maintenance.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-semibold">{maintenance.title}</h3>
                                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(maintenance.status)}`}>
                                            {maintenance.status}
                                        </span>
                                        <span className="px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
                                            {maintenance.maintenanceType}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                        <div>
                                            <p className="font-medium">Asset: {maintenance.assetName}</p>
                                            <p>Code: {maintenance.assetCode}</p>
                                        </div>
                                        <div>
                                            <p>Scheduled: {maintenance.scheduledDate}</p>
                                            {maintenance.completedDate && <p>Completed: {maintenance.completedDate}</p>}
                                        </div>
                                        {maintenance.vendorName && (
                                            <div>
                                                <p>Vendor: {maintenance.vendorName}</p>
                                                {maintenance.vendorContact && <p>Contact: {maintenance.vendorContact}</p>}
                                            </div>
                                        )}
                                        {maintenance.estimatedCost && (
                                            <div>
                                                <p>Estimated Cost: ₹{maintenance.estimatedCost}</p>
                                                {maintenance.actualCost && <p>Actual Cost: ₹{maintenance.actualCost}</p>}
                                            </div>
                                        )}
                                    </div>
                                    {maintenance.description && (
                                        <p className="mt-2 text-sm text-gray-600">{maintenance.description}</p>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    {maintenance.status === MaintenanceStatus.SCHEDULED && (
                                        <button
                                            onClick={() => handleUpdateStatus(maintenance.id, MaintenanceStatus.IN_PROGRESS)}
                                            className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
                                        >
                                            Start
                                        </button>
                                    )}
                                    {maintenance.status === MaintenanceStatus.IN_PROGRESS && (
                                        <button
                                            onClick={() => handleUpdateStatus(maintenance.id, MaintenanceStatus.COMPLETED)}
                                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                                        >
                                            Complete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showScheduleModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">Schedule Maintenance</h2>
                        <form onSubmit={handleSchedule} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Select Asset *</label>
                                <select
                                    required
                                    value={scheduleForm.assetId}
                                    onChange={(e) => setScheduleForm({ ...scheduleForm, assetId: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                >
                                    <option value="">Select an asset...</option>
                                    {assets?.map((asset) => (
                                        <option key={asset.id} value={asset.id}>
                                            {asset.assetName} ({asset.assetCode})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Maintenance Type *</label>
                                <select
                                    value={scheduleForm.maintenanceType}
                                    onChange={(e) =>
                                        setScheduleForm({ ...scheduleForm, maintenanceType: e.target.value as MaintenanceType })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                >
                                    {Object.values(MaintenanceType).map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={scheduleForm.title}
                                    onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Scheduled Date *</label>
                                <input
                                    type="date"
                                    required
                                    value={scheduleForm.scheduledDate}
                                    onChange={(e) => setScheduleForm({ ...scheduleForm, scheduledDate: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={scheduleForm.description || ''}
                                    onChange={(e) => setScheduleForm({ ...scheduleForm, description: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Estimated Cost</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={scheduleForm.estimatedCost || ''}
                                    onChange={(e) =>
                                        setScheduleForm({ ...scheduleForm, estimatedCost: Number(e.target.value) })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowScheduleModal(false)}
                                    className="px-4 py-2 border rounded hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSchedulingMaintenance}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isSchedulingMaintenance ? 'Scheduling...' : 'Schedule'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
