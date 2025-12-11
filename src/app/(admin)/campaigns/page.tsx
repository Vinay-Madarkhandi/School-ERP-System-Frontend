'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useCampaigns, useCampaignMutations, useCampaignAnalytics } from '@/hooks/use-campaigns';
import { useActiveFeePackages } from '@/hooks/use-fees';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { CampaignRequest, CampaignStatus } from '@/types/campaign';

export default function CampaignsPage() {
  const [page, setPage] = useState(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: campaignsData, isLoading } = useCampaigns(schoolId, page, 20);
  const { data: analytics } = useCampaignAnalytics(schoolId);
  const { data: feePackages } = useActiveFeePackages(schoolId, '2024-2025');
  const { createCampaign, executeCampaign, completeCampaign, isCreating, isExecuting } = useCampaignMutations();

  const [formData, setFormData] = useState<CampaignRequest>({
    schoolId,
    name: '',
    feePackageId: '',
    academicYear: '2024-2025',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCampaign(formData);
    setShowCreateForm(false);
    setFormData({
      schoolId,
      name: '',
      feePackageId: '',
      academicYear: '2024-2025',
    });
  };

  const getStatusBadge = (status: CampaignStatus) => {
    const colors: Record<CampaignStatus, string> = {
      [CampaignStatus.DRAFT]: 'bg-gray-100 text-gray-800',
      [CampaignStatus.ACTIVE]: 'bg-blue-100 text-blue-800',
      [CampaignStatus.COMPLETED]: 'bg-green-100 text-green-800',
      [CampaignStatus.CANCELLED]: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Fee Campaigns</h1>
              <div className="flex gap-2">
                <Button onClick={() => window.location.href = '/campaigns/analytics'}>
                  View Analytics
                </Button>
                <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                  {showCreateForm ? 'Cancel' : 'Create Campaign'}
                </Button>
              </div>
            </div>

            {analytics && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white shadow rounded-lg p-6">
                  <div className="text-sm font-medium text-gray-500">Total Campaigns</div>
                  <div className="mt-2 text-3xl font-bold text-gray-900">{analytics.totalCampaigns}</div>
                </div>
                <div className="bg-white shadow rounded-lg p-6">
                  <div className="text-sm font-medium text-gray-500">Active Campaigns</div>
                  <div className="mt-2 text-3xl font-bold text-blue-600">{analytics.activeCampaigns}</div>
                </div>
                <div className="bg-white shadow rounded-lg p-6">
                  <div className="text-sm font-medium text-gray-500">Total Collected</div>
                  <div className="mt-2 text-3xl font-bold text-green-600">
                    ₹{analytics.totalAmountCollected.toLocaleString()}
                  </div>
                </div>
                <div className="bg-white shadow rounded-lg p-6">
                  <div className="text-sm font-medium text-gray-500">Collection Rate</div>
                  <div className="mt-2 text-3xl font-bold text-purple-600">
                    {analytics.overallCollectionPercentage.toFixed(1)}%
                  </div>
                </div>
              </div>
            )}

            {showCreateForm && (
              <div className="bg-white shadow rounded-lg p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Campaign</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Campaign Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fee Package *
                      </label>
                      <select
                        value={formData.feePackageId}
                        onChange={(e) => setFormData({ ...formData, feePackageId: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        required
                      >
                        <option value="">Select fee package...</option>
                        {feePackages?.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} - ₹{pkg.amount.toLocaleString()}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={formData.startDate || ''}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate || ''}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      rows={3}
                    />
                  </div>

                  <Button type="submit" disabled={isCreating}>
                    {isCreating ? 'Creating...' : 'Create Campaign'}
                  </Button>
                </form>
              </div>
            )}

            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">All Campaigns</h2>
              </div>

              {isLoading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Loading campaigns...</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Campaign
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Students
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Collection
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {campaignsData?.content.map((campaign) => (
                          <tr key={campaign.id}>
                            <td className="px-6 py-4">
                              <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                              <div className="text-sm text-gray-500">{campaign.description}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(campaign.status)}`}>
                                {campaign.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {campaign.assignedStudentCount} / {campaign.targetStudentCount}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                ₹{campaign.totalAmount.toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-500">
                                Pending: ₹{campaign.pendingAmount.toLocaleString()}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {campaign.collectionPercentage.toFixed(1)}%
                              </div>
                              <div className="text-sm text-gray-500">
                                ₹{campaign.collectedAmount.toLocaleString()}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex justify-end gap-2">
                                {campaign.status === CampaignStatus.DRAFT && (
                                  <Button
                                    size="sm"
                                    onClick={() => executeCampaign(campaign.id)}
                                    disabled={isExecuting}
                                  >
                                    Execute
                                  </Button>
                                )}
                                {campaign.status === CampaignStatus.ACTIVE && (
                                  <Button
                                    size="sm"
                                    onClick={() => completeCampaign(campaign.id)}
                                  >
                                    Complete
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {campaignsData && campaignsData.totalPages > 1 && (
                    <div className="flex justify-between items-center px-6 py-4 border-t border-gray-200">
                      <Button
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-gray-700">
                        Page {page + 1} of {campaignsData.totalPages}
                      </span>
                      <Button
                        onClick={() => setPage(p => p + 1)}
                        disabled={page >= campaignsData.totalPages - 1}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
