'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useStaff, useStaffMutations, useSearchStaff } from '@/hooks/use-staff';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { Staff, StaffStatus, Department, Designation } from '@/types/staff';

export default function StaffPage() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | ''>('');
  const [statusFilter, setStatusFilter] = useState<StaffStatus | ''>('');
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: staffData, isLoading } = searchQuery
    ? useSearchStaff(schoolId, searchQuery, page, 20)
    : useStaff(page, 20);

  const { updateStatus, deleteStaff } = useStaffMutations();

  const getStatusBadge = (status: StaffStatus) => {
    const colors: Record<StaffStatus, string> = {
      [StaffStatus.ACTIVE]: 'bg-green-100 text-green-800',
      [StaffStatus.INACTIVE]: 'bg-gray-100 text-gray-800',
      [StaffStatus.ON_LEAVE]: 'bg-yellow-100 text-yellow-800',
      [StaffStatus.SUSPENDED]: 'bg-red-100 text-red-800',
      [StaffStatus.TERMINATED]: 'bg-red-200 text-red-900',
      [StaffStatus.RESIGNED]: 'bg-orange-100 text-orange-800',
      [StaffStatus.RETIRED]: 'bg-blue-100 text-blue-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getDepartmentBadge = (department: Department) => {
    return 'bg-purple-100 text-purple-800';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Staff Directory</h1>
              <Button onClick={() => window.location.href = '/staff/new'}>
                Add New Staff
              </Button>
            </div>

            <div className="mb-4 flex gap-4">
              <input
                type="text"
                placeholder="Search by name, employee ID, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value as Department | '')}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Departments</option>
                {Object.values(Department).map((dept) => (
                  <option key={dept} value={dept}>{dept.replace(/_/g, ' ')}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StaffStatus | '')}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Status</option>
                {Object.values(StaffStatus).map((status) => (
                  <option key={status} value={status}>{status.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading staff...</p>
              </div>
            ) : (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Staff Member
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Employee ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Department
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Designation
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
                      {staffData?.content.map((staff: Staff) => (
                        <tr key={staff.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                {staff.photoUrl ? (
                                  <img
                                    className="h-10 w-10 rounded-full"
                                    src={staff.photoUrl}
                                    alt=""
                                  />
                                ) : (
                                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-500 font-medium">
                                      {staff.firstName[0]}{staff.lastName[0]}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {staff.firstName} {staff.lastName}
                                </div>
                                {staff.isClassTeacher && (
                                  <div className="text-xs text-blue-600">Class Teacher</div>
                                )}
                                {staff.isHod && (
                                  <div className="text-xs text-purple-600">HOD</div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{staff.employeeId}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getDepartmentBadge(staff.department)}`}>
                              {staff.department.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {staff.designation.replace(/_/g, ' ')}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{staff.phoneNumber || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{staff.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(staff.status)}`}>
                              {staff.status.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/staff/${staff.id}`}
                              >
                                View
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/staff/${staff.id}/edit`}
                              >
                                Edit
                              </Button>
                              {staff.status === StaffStatus.ACTIVE && (
                                <Button
                                  size="sm"
                                  onClick={() => updateStatus({ id: staff.id, status: StaffStatus.INACTIVE })}
                                >
                                  Deactivate
                                </Button>
                              )}
                              <Button
                                size="sm"
                                onClick={() => {
                                  if (confirm('Are you sure you want to delete this staff member?')) {
                                    deleteStaff(staff.id);
                                  }
                                }}
                              >
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {staffData && staffData.totalPages > 1 && (
                  <div className="flex justify-between items-center mt-4">
                    <Button
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-700">
                      Page {page + 1} of {staffData.totalPages}
                    </span>
                    <Button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= staffData.totalPages - 1}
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
