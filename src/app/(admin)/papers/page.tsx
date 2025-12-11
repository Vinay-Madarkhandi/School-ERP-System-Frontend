'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { usePapers, usePaperMutations } from '@/hooks/use-question-bank';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { PaperGenerationRequest, DifficultyLevel, QuestionType, PaperStatus } from '@/types/question-bank';

export default function PapersPage() {
  const [page, setPage] = useState(0);
  const [showGenerateForm, setShowGenerateForm] = useState(false);
  const [formData, setFormData] = useState<PaperGenerationRequest>({
    schoolId: '',
    paperName: '',
    subjectName: '',
    className: '',
    academicYear: '2024-25',
    totalMarks: 100,
    durationMinutes: 180,
  });

  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: papersData, isLoading } = usePapers(schoolId, page, 20);
  const { generatePaper, publishPaper, isGenerating, isPublishing } = usePaperMutations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generatePaper.mutate({ ...formData, schoolId });
    setShowGenerateForm(false);
    setFormData({
      schoolId: '',
      paperName: '',
      subjectName: '',
      className: '',
      academicYear: '2024-25',
      totalMarks: 100,
      durationMinutes: 180,
    });
  };

  const getStatusColor = (status: PaperStatus) => {
    switch (status) {
      case PaperStatus.PUBLISHED:
        return 'bg-green-100 text-green-800';
      case PaperStatus.DRAFT:
        return 'bg-yellow-100 text-yellow-800';
      case PaperStatus.FINALIZED:
        return 'bg-blue-100 text-blue-800';
      case PaperStatus.ARCHIVED:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Paper Generation</h1>
              <Button onClick={() => setShowGenerateForm(!showGenerateForm)}>
                {showGenerateForm ? 'Cancel' : 'Generate Paper'}
              </Button>
            </div>

            {showGenerateForm && (
              <div className="bg-white shadow rounded-lg p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Auto-Generate Paper</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Paper Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.paperName}
                        onChange={(e) => setFormData({ ...formData, paperName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subjectName}
                        onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Class Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.className}
                        onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Academic Year
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.academicYear}
                        onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Total Marks
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.totalMarks}
                        onChange={(e) => setFormData({ ...formData, totalMarks: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.durationMinutes}
                        onChange={(e) => setFormData({ ...formData, durationMinutes: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={isGenerating} className="w-full">
                    {isGenerating ? 'Generating...' : 'Generate Paper'}
                  </Button>
                </form>
              </div>
            )}

            <div className="bg-white shadow rounded-lg overflow-hidden">
              {isLoading ? (
                <div className="p-6 text-center text-gray-500">Loading papers...</div>
              ) : papersData?.content && papersData.content.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Paper Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Subject
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Class
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Questions
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Marks
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {papersData.content.map((paper: any) => (
                        <tr key={paper.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {paper.paperName}
                            {paper.isAutoGenerated && (
                              <span className="ml-2 text-xs text-blue-600">(Auto)</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {paper.subjectName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {paper.className}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {paper.questionCount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {paper.totalMarks}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(paper.status)}`}>
                              {paper.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            {paper.status === PaperStatus.DRAFT && (
                              <button
                                onClick={() => publishPaper.mutate(paper.id)}
                                disabled={isPublishing}
                                className="text-green-600 hover:text-green-900"
                              >
                                Publish
                              </button>
                            )}
                            <a href={`/papers/${paper.id}`} className="text-blue-600 hover:text-blue-900">
                              View
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 text-center text-gray-500">No papers found</div>
              )}

              {papersData && papersData.totalPages > 1 && (
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <Button onClick={() => setPage(page - 1)} disabled={page === 0}>
                      Previous
                    </Button>
                    <Button onClick={() => setPage(page + 1)} disabled={page >= papersData.totalPages - 1}>
                      Next
                    </Button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing page <span className="font-medium">{page + 1}</span> of{' '}
                        <span className="font-medium">{papersData.totalPages}</span>
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <Button onClick={() => setPage(page - 1)} disabled={page === 0} className="mr-2">
                          Previous
                        </Button>
                        <Button onClick={() => setPage(page + 1)} disabled={page >= papersData.totalPages - 1}>
                          Next
                        </Button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
