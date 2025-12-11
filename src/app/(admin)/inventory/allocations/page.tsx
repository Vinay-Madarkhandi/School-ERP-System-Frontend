'use client';

import { useState } from 'react';
import { useAllocations, useAvailableAssets, useInventoryMutations } from '@/hooks/use-inventory';
import { AssetAllocationRequest, AllocationStatus, AssetCondition } from '@/types/inventory';

export default function AllocationPage() {
    const [schoolId] = useState('sample-school-id');
    const [showAllocateModal, setShowAllocateModal] = useState(false);

    const { data: allocations, isLoading } = useAllocations(schoolId);
    const { data: availableAssets } = useAvailableAssets(schoolId);
    const { allocateAsset, returnAsset, isAllocatingAsset, isReturningAsset } = useInventoryMutations();

    const [allocateForm, setAllocateForm] = useState<AssetAllocationRequest>({
        schoolId: schoolId,
        assetId: '',
        allocatedToId: '',
        allocatedToType: 'TEACHER',
        allocatedToName: '',
    });

    const handleAllocate = (e: React.FormEvent) => {
        e.preventDefault();
        allocateAsset.mutate(allocateForm, {
            onSuccess: () => {
                alert('Asset allocated successfully!');
                setShowAllocateModal(false);
                setAllocateForm({
                    schoolId: schoolId,
                    assetId: '',
                    allocatedToId: '',
                    allocatedToType: 'TEACHER',
                    allocatedToName: '',
                });
            },
            onError: (error: any) => {
                alert(error.message || 'Failed to allocate asset');
            },
        });
    };

    const handleReturn = (allocationId: string) => {
        const condition = prompt('Enter asset condition (GOOD, FAIR, DAMAGED):');
        if (condition) {
            returnAsset.mutate(
                {
                    id: allocationId,
                    returnedBy: 'admin-id',
                    conditionOnReturn: condition as AssetCondition,
                },
                {
                    onSuccess: () => {
                        alert('Asset returned successfully!');
                    },
                }
            );
        }
    };

    const getStatusColor = (status: AllocationStatus) => {
        switch (status) {
            case AllocationStatus.ACTIVE:
                return 'bg-blue-100 text-blue-800';
            case AllocationStatus.RETURNED:
                return 'bg-green-100 text-green-800';
            case AllocationStatus.LOST:
            case AllocationStatus.DAMAGED:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Asset Allocations</h1>
                <button
                    onClick={() => setShowAllocateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Allocate Asset
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading allocations...</div>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium">Asset</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Allocated To</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Allocation Date</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {allocations?.map((allocation) => (
                                <tr key={allocation.id}>
                                    <td className="px-4 py-3">
                                        <div className="font-medium">{allocation.assetName}</div>
                                        <div className="text-sm text-gray-500">{allocation.assetCode}</div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div>{allocation.allocatedToName}</div>
                                        <div className="text-sm text-gray-500">{allocation.allocatedToType}</div>
                                    </td>
                                    <td className="px-4 py-3">{allocation.location || '-'}</td>
                                    <td className="px-4 py-3">{allocation.allocationDate}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(allocation.status)}`}>
                                            {allocation.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {allocation.status === AllocationStatus.ACTIVE && (
                                            <button
                                                onClick={() => handleReturn(allocation.id)}
                                                disabled={isReturningAsset}
                                                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 disabled:opacity-50"
                                            >
                                                Return
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showAllocateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">Allocate Asset</h2>
                        <form onSubmit={handleAllocate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Select Asset *</label>
                                <select
                                    required
                                    value={allocateForm.assetId}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, assetId: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                >
                                    <option value="">Select an asset...</option>
                                    {availableAssets?.map((asset) => (
                                        <option key={asset.id} value={asset.id}>
                                            {asset.assetName} ({asset.assetCode})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Allocated To Type *</label>
                                <select
                                    value={allocateForm.allocatedToType}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, allocatedToType: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                >
                                    <option value="TEACHER">Teacher</option>
                                    <option value="STAFF">Staff</option>
                                    <option value="DEPARTMENT">Department</option>
                                    <option value="STUDENT">Student</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Allocated To ID *</label>
                                <input
                                    type="text"
                                    required
                                    value={allocateForm.allocatedToId}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, allocatedToId: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    placeholder="Enter user/department ID"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Allocated To Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={allocateForm.allocatedToName}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, allocatedToName: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Location</label>
                                <input
                                    type="text"
                                    value={allocateForm.location || ''}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, location: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Purpose</label>
                                <textarea
                                    value={allocateForm.purpose || ''}
                                    onChange={(e) => setAllocateForm({ ...allocateForm, purpose: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowAllocateModal(false)}
                                    className="px-4 py-2 border rounded hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isAllocatingAsset}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isAllocatingAsset ? 'Allocating...' : 'Allocate'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
