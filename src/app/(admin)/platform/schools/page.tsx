'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useSchools, useSchoolMutations } from '@/hooks/use-schools';
import { Button } from '@/components/ui/button';
import { School, SchoolStatus } from '@/types/school';

export default function PlatformSchoolsPage() {
  const [page, setPage] = useState(0);
  const { data: schoolsData, isLoading } = useSchools(page, 20);
  const { verifySchool, activateSchool, suspendSchool } = useSchoolMutations();

  const getStatusBadge = (status: SchoolStatus) => {
    const colors = {
      ACTIVE: 'bg-green-100 text-green-800',
      INACTIVE: 'bg-gray-100 text-gray-800',
      SUSPENDED: 'bg-red-100 text-red-800',
      PENDING_APPROVAL: 'bg-yellow-100 text-yellow-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Platform - Schools Management</h1>
              <Button onClick={() => window.location.href = '/platform/schools/new'}>
                Register New School
              </Button>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading schools...</p>
              </div>
            ) : (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          School
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Code
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Students
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {schoolsData?.content.map((school: School) => (
                        <tr key={school.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{school.name}</div>
                                <div className="text-sm text-gray-500">{school.city}, {school.state}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{school.code}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{school.type}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(school.status)}`}>
                              {school.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {school.totalStudents || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-2">
                              {school.status === 'PENDING_APPROVAL' && (
                                <Button
                                  size="sm"
                                  onClick={() => verifySchool(school.id)}
                                >
                                  Verify
                                </Button>
                              )}
                              {school.status !== 'ACTIVE' && (
                                <Button
                                  size="sm"
                                  onClick={() => activateSchool(school.id)}
                                >
                                  Activate
                                </Button>
                              )}
                              {school.status === 'ACTIVE' && (
                                <Button
                                  size="sm"
                                  onClick={() => suspendSchool(school.id)}
                                >
                                  Suspend
                                </Button>
                              )}
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/platform/schools/${school.id}`}
                              >
                                View
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {schoolsData && schoolsData.totalPages > 1 && (
                  <div className="flex justify-between items-center mt-4">
                    <Button
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-700">
                      Page {page + 1} of {schoolsData.totalPages}
                    </span>
                    <Button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= schoolsData.totalPages - 1}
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
