'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { usePendingLeaves, useLeaveMutations } from '@/hooks/use-staff-attendance';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { Leave, LeaveStatus } from '@/types/staff-attendance';

export default function StaffAttendancePage() {
  const [page, setPage] = useState(0);
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: leavesData, isLoading } = usePendingLeaves(schoolId, page, 20);
  const { approveLeave, rejectLeave } = useLeaveMutations();

  const getStatusBadge = (status: LeaveStatus) => {
    const colors: Record<LeaveStatus, string> = {
      [LeaveStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
      [LeaveStatus.APPROVED]: 'bg-green-100 text-green-800',
      [LeaveStatus.REJECTED]: 'bg-red-100 text-red-800',
      [LeaveStatus.CANCELLED]: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const handleApprove = (id: string) => {
    const comments = prompt('Enter approval comments (optional):');
    approveLeave({ id, data: { comments: comments || undefined } });
  };

  const handleReject = (id: string) => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      rejectLeave({ id, data: { reason } });
    }
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Staff Attendance Dashboard</h1>
              <div className="flex gap-2">
                <Button onClick={() => window.location.href = '/staff-attendance/leave-request'}>
                  Apply Leave
                </Button>
                <Button onClick={() => window.location.href = '/staff-attendance/reports'}>
                  View Reports
                </Button>
              </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Leave Requests</h2>

              {isLoading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Loading leave requests...</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Staff Member
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Leave Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Duration
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Reason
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
                        {leavesData?.content.map((leave: Leave) => (
                          <tr key={leave.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                Staff ID: {leave.staffId}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {leave.leaveType.replace(/_/g, ' ')}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                              </div>
                              <div className="text-sm text-gray-500">
                                {leave.totalDays} day{leave.totalDays > 1 ? 's' : ''}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900 max-w-xs truncate">
                                {leave.reason || 'N/A'}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(leave.status)}`}>
                                {leave.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => handleApprove(leave.id)}
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => handleReject(leave.id)}
                                >
                                  Reject
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {leavesData && leavesData.totalPages > 1 && (
                    <div className="flex justify-between items-center mt-4">
                      <Button
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-gray-700">
                        Page {page + 1} of {leavesData.totalPages}
                      </span>
                      <Button
                        onClick={() => setPage(p => p + 1)}
                        disabled={page >= leavesData.totalPages - 1}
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
