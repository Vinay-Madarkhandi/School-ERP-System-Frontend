'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useAdmissions, useAdmissionMutations, useSearchAdmissions } from '@/hooks/use-admissions';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { Admission, AdmissionStatus } from '@/types/admission';

export default function AdmissionsPage() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<AdmissionStatus | ''>('');
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: admissionsData, isLoading } = searchQuery
    ? useSearchAdmissions(schoolId, searchQuery, page, 20)
    : useAdmissions(page, 20);

  const { approveAdmission, rejectAdmission, deleteAdmission } = useAdmissionMutations();

  const getStatusBadge = (status: AdmissionStatus) => {
    const colors: Record<AdmissionStatus, string> = {
      [AdmissionStatus.DRAFT]: 'bg-gray-100 text-gray-800',
      [AdmissionStatus.SUBMITTED]: 'bg-blue-100 text-blue-800',
      [AdmissionStatus.UNDER_REVIEW]: 'bg-yellow-100 text-yellow-800',
      [AdmissionStatus.APPROVED]: 'bg-green-100 text-green-800',
      [AdmissionStatus.REJECTED]: 'bg-red-100 text-red-800',
      [AdmissionStatus.WAITLISTED]: 'bg-orange-100 text-orange-800',
      [AdmissionStatus.WITHDRAWN]: 'bg-gray-200 text-gray-900',
      [AdmissionStatus.ENROLLED]: 'bg-purple-100 text-purple-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const handleApprove = (id: string) => {
    const comments = prompt('Enter approval comments (optional):');
    const feeAmount = prompt('Enter admission fee amount (optional):');
    approveAdmission({ id, data: { comments: comments || undefined, admissionFeeAmount: feeAmount || undefined } });
  };

  const handleReject = (id: string) => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      rejectAdmission({ id, data: { reason } });
    }
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Admission Management</h1>
              <Button onClick={() => window.location.href = '/admissions/new'}>
                New Application
              </Button>
            </div>

            <div className="mb-4 flex gap-4">
              <input
                type="text"
                placeholder="Search by name, application number, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as AdmissionStatus | '')}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Status</option>
                <option value={AdmissionStatus.DRAFT}>Draft</option>
                <option value={AdmissionStatus.SUBMITTED}>Submitted</option>
                <option value={AdmissionStatus.UNDER_REVIEW}>Under Review</option>
                <option value={AdmissionStatus.APPROVED}>Approved</option>
                <option value={AdmissionStatus.REJECTED}>Rejected</option>
                <option value={AdmissionStatus.WAITLISTED}>Waitlisted</option>
                <option value={AdmissionStatus.ENROLLED}>Enrolled</option>
              </select>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading admissions...</p>
              </div>
            ) : (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Application
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Class
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {admissionsData?.content.map((admission: Admission) => (
                        <tr key={admission.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {admission.applicationNumber}
                            </div>
                            <div className="text-sm text-gray-500">
                              {new Date(admission.createdAt).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {admission.firstName} {admission.lastName}
                            </div>
                            <div className="text-sm text-gray-500">
                              {admission.academicYear}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {admission.applyingForClassName || 'Not Specified'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{admission.phoneNumber || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{admission.email || 'N/A'}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(admission.status)}`}>
                              {admission.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/admissions/${admission.id}`}
                              >
                                View
                              </Button>
                              {(admission.status === AdmissionStatus.SUBMITTED || 
                                admission.status === AdmissionStatus.UNDER_REVIEW) && (
                                <>
                                  <Button
                                    size="sm"
                                    onClick={() => handleApprove(admission.id)}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    onClick={() => handleReject(admission.id)}
                                  >
                                    Reject
                                  </Button>
                                </>
                              )}
                              {admission.status === AdmissionStatus.DRAFT && (
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    if (confirm('Are you sure you want to delete this application?')) {
                                      deleteAdmission(admission.id);
                                    }
                                  }}
                                >
                                  Delete
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {admissionsData && admissionsData.totalPages > 1 && (
                  <div className="flex justify-between items-center mt-4">
                    <Button
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-700">
                      Page {page + 1} of {admissionsData.totalPages}
                    </span>
                    <Button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= admissionsData.totalPages - 1}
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
    </ProtectedRoute>
  );
}
