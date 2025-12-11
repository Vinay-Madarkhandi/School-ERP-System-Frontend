'use client';

import { useState } from 'react';
import { useAssets, useInventoryMutations } from '@/hooks/use-inventory';
import { AssetRequest, AssetCategory, AssetStatus, AssetCondition } from '@/types/inventory';

export default function AssetCatalogPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const { data: assets, isLoading } = useAssets(schoolId);
    const { createAsset, deleteAsset, isCreatingAsset } = useInventoryMutations();

    const [formData, setFormData] = useState<AssetRequest>({
        schoolId: schoolId,
        assetCode: '',
        assetName: '',
        category: AssetCategory.OTHER,
        status: AssetStatus.AVAILABLE,
        condition: AssetCondition.GOOD,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createAsset.mutate(
            { data: formData, addedBy: 'admin-id' },
            {
                onSuccess: () => {
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        assetCode: '',
                        assetName: '',
                        category: AssetCategory.OTHER,
                        status: AssetStatus.AVAILABLE,
                        condition: AssetCondition.GOOD,
                    });
                },
            }
        );
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this asset?')) {
            deleteAsset.mutate(id);
        }
    };

    const getStatusColor = (status: AssetStatus) => {
        switch (status) {
            case AssetStatus.AVAILABLE:
                return 'bg-green-100 text-green-800';
            case AssetStatus.IN_USE:
                return 'bg-blue-100 text-blue-800';
            case AssetStatus.UNDER_MAINTENANCE:
                return 'bg-yellow-100 text-yellow-800';
            case AssetStatus.DAMAGED:
            case AssetStatus.LOST:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredAssets = assets?.filter(
        (asset) =>
            asset.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            asset.assetCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
            asset.brand?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Asset Catalog</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Add Asset
                </button>
            </div>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by name, code, or brand..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-96 border rounded-lg px-4 py-2"
                />
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading assets...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredAssets?.map((asset) => (
                        <div key={asset.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-lg font-semibold">{asset.assetName}</h3>
                                    <p className="text-sm text-gray-500">{asset.assetCode}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(asset.status)}`}>
                                    {asset.status}
                                </span>
                            </div>
                            <div className="text-sm text-gray-600 space-y-1">
                                <p>Category: {asset.category}</p>
                                {asset.brand && <p>Brand: {asset.brand}</p>}
                                {asset.model && <p>Model: {asset.model}</p>}
                                {asset.location && <p>Location: {asset.location}</p>}
                                <p>Condition: {asset.condition}</p>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                                    Allocate
                                </button>
                                <button className="flex-1 bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(asset.id)}
                                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Add New Asset</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Asset Code *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.assetCode}
                                        onChange={(e) => setFormData({ ...formData, assetCode: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Asset Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.assetName}
                                        onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) =>
                                            setFormData({ ...formData, category: e.target.value as AssetCategory })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(AssetCategory).map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat.replace('_', ' ')}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Brand</label>
                                    <input
                                        type="text"
                                        value={formData.brand || ''}
                                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Model</label>
                                    <input
                                        type="text"
                                        value={formData.model || ''}
                                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Serial Number</label>
                                    <input
                                        type="text"
                                        value={formData.serialNumber || ''}
                                        onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Location</label>
                                    <input
                                        type="text"
                                        value={formData.location || ''}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Purchase Price</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.purchasePrice || ''}
                                        onChange={(e) =>
                                            setFormData({ ...formData, purchasePrice: Number(e.target.value) })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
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
                                    disabled={isCreatingAsset}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingAsset ? 'Adding...' : 'Add Asset'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
