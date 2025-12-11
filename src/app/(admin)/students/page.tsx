'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useStudents, useStudentMutations, useSearchStudents } from '@/hooks/use-students';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { Student, StudentStatus } from '@/types/student';

export default function StudentsPage() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: studentsData, isLoading } = searchQuery
    ? useSearchStudents(schoolId, searchQuery, page, 20)
    : useStudents(page, 20);

  const { updateStatus, deleteStudent } = useStudentMutations();

  const getStatusBadge = (status: StudentStatus) => {
    const colors: Record<StudentStatus, string> = {
      [StudentStatus.ACTIVE]: 'bg-green-100 text-green-800',
      [StudentStatus.INACTIVE]: 'bg-gray-100 text-gray-800',
      [StudentStatus.GRADUATED]: 'bg-blue-100 text-blue-800',
      [StudentStatus.TRANSFERRED]: 'bg-yellow-100 text-yellow-800',
      [StudentStatus.SUSPENDED]: 'bg-red-100 text-red-800',
      [StudentStatus.EXPELLED]: 'bg-red-200 text-red-900',
      [StudentStatus.WITHDRAWN]: 'bg-orange-100 text-orange-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
              <div className="flex gap-2">
                <Button onClick={() => window.location.href = '/students/bulk-import'}>
                  Bulk Import
                </Button>
                <Button onClick={() => window.location.href = '/students/new'}>
                  Add New Student
                </Button>
              </div>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search by name, admission number, roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading students...</p>
              </div>
            ) : (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Admission No.
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Class/Section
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
                      {studentsData?.content.map((student: Student) => (
                        <tr key={student.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                {student.photoUrl ? (
                                  <img
                                    className="h-10 w-10 rounded-full"
                                    src={student.photoUrl}
                                    alt=""
                                  />
                                ) : (
                                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-500 font-medium">
                                      {student.firstName[0]}{student.lastName[0]}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {student.firstName} {student.lastName}
                                </div>
                                <div className="text-sm text-gray-500">
                                  Roll: {student.rollNumber || 'N/A'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{student.admissionNumber}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {student.section || 'Not Assigned'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{student.phoneNumber || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{student.email || 'N/A'}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(student.status)}`}>
                              {student.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/students/${student.id}`}
                              >
                                View
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/students/${student.id}/edit`}
                              >
                                Edit
                              </Button>
                              {student.status === StudentStatus.ACTIVE && (
                                <Button
                                  size="sm"
                                  onClick={() => updateStatus({ id: student.id, status: StudentStatus.INACTIVE })}
                                >
                                  Deactivate
                                </Button>
                              )}
                              <Button
                                size="sm"
                                onClick={() => {
                                  if (confirm('Are you sure you want to delete this student?')) {
                                    deleteStudent(student.id);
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

                {studentsData && studentsData.totalPages > 1 && (
                  <div className="flex justify-between items-center mt-4">
                    <Button
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-700">
                      Page {page + 1} of {studentsData.totalPages}
                    </span>
                    <Button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= studentsData.totalPages - 1}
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
