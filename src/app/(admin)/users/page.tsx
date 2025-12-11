'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useUsers, useUserMutations } from '@/hooks/use-users';
import { Button } from '@/components/ui/button';
import { User } from '@/types/user';

export default function UsersPage() {
  const [page, setPage] = useState(0);
  const { data: usersData, isLoading } = useUsers(page, 20);
  const { activateUser, deactivateUser, deleteUser } = useUserMutations();

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      ROLE_ADMIN: 'bg-purple-100 text-purple-800',
      ROLE_PRINCIPAL: 'bg-blue-100 text-blue-800',
      ROLE_TEACHER: 'bg-green-100 text-green-800',
      ROLE_STUDENT: 'bg-yellow-100 text-yellow-800',
      ROLE_PARENT: 'bg-pink-100 text-pink-800',
      ROLE_TRANSPORT: 'bg-orange-100 text-orange-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
              <div className="flex gap-2">
                <Button onClick={() => window.location.href = '/users/bulk-import'}>
                  Bulk Import
                </Button>
                <Button onClick={() => window.location.href = '/users/new'}>
                  Add New User
                </Button>
              </div>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading users...</p>
              </div>
            ) : (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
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
                      {usersData?.content.map((user: User) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {user.firstName} {user.lastName}
                                </div>
                                <div className="text-sm text-gray-500">@{user.username}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{user.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadge(user.role)}`}>
                              {user.role.replace('ROLE_', '')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {user.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-2">
                              {!user.isActive ? (
                                <Button
                                  size="sm"
                                  onClick={() => activateUser(user.id)}
                                >
                                  Activate
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  onClick={() => deactivateUser(user.id)}
                                >
                                  Deactivate
                                </Button>
                              )}
                              <Button
                                size="sm"
                                onClick={() => window.location.href = `/users/${user.id}`}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => {
                                  if (confirm('Are you sure you want to delete this user?')) {
                                    deleteUser(user.id);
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

                {usersData && usersData.totalPages > 1 && (
                  <div className="flex justify-between items-center mt-4">
                    <Button
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                      disabled={page === 0}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-700">
                      Page {page + 1} of {usersData.totalPages}
                    </span>
                    <Button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= usersData.totalPages - 1}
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
