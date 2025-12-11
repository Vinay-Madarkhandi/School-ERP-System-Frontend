'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useQuestions, useQuestionMutations } from '@/hooks/use-question-bank';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { QuestionRequest, QuestionType, DifficultyLevel, QuestionStatus } from '@/types/question-bank';

export default function QuestionBankPage() {
  const [page, setPage] = useState(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState<QuestionRequest>({
    schoolId: '',
    questionText: '',
    questionType: QuestionType.MULTIPLE_CHOICE,
    difficultyLevel: DifficultyLevel.MEDIUM,
    marks: 1,
  });

  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: questionsData, isLoading } = useQuestions(schoolId, undefined, page, 20);
  const { createQuestion, isCreating } = useQuestionMutations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createQuestion.mutate({ ...formData, schoolId });
    setShowCreateForm(false);
    setFormData({
      schoolId: '',
      questionText: '',
      questionType: QuestionType.MULTIPLE_CHOICE,
      difficultyLevel: DifficultyLevel.MEDIUM,
      marks: 1,
    });
  };

  const getStatusColor = (status: QuestionStatus) => {
    switch (status) {
      case QuestionStatus.ACTIVE:
        return 'bg-green-100 text-green-800';
      case QuestionStatus.DRAFT:
        return 'bg-yellow-100 text-yellow-800';
      case QuestionStatus.UNDER_REVIEW:
        return 'bg-blue-100 text-blue-800';
      case QuestionStatus.ARCHIVED:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: DifficultyLevel) => {
    switch (difficulty) {
      case DifficultyLevel.VERY_EASY:
        return 'bg-green-100 text-green-800';
      case DifficultyLevel.EASY:
        return 'bg-blue-100 text-blue-800';
      case DifficultyLevel.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      case DifficultyLevel.HARD:
        return 'bg-orange-100 text-orange-800';
      case DifficultyLevel.VERY_HARD:
        return 'bg-red-100 text-red-800';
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
              <h1 className="text-3xl font-bold text-gray-900">Question Bank</h1>
              <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                {showCreateForm ? 'Cancel' : 'Add Question'}
              </Button>
            </div>

            {showCreateForm && (
              <div className="bg-white shadow rounded-lg p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Question</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      required
                      value={formData.questionText}
                      onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question Type
                      </label>
                      <select
                        required
                        value={formData.questionType}
                        onChange={(e) => setFormData({ ...formData, questionType: e.target.value as QuestionType })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        {Object.values(QuestionType).map((type) => (
                          <option key={type} value={type}>
                            {type.replace(/_/g, ' ')}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Difficulty Level
                      </label>
                      <select
                        required
                        value={formData.difficultyLevel}
                        onChange={(e) => setFormData({ ...formData, difficultyLevel: e.target.value as DifficultyLevel })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        {Object.values(DifficultyLevel).map((level) => (
                          <option key={level} value={level}>
                            {level.replace(/_/g, ' ')}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marks
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.marks}
                        onChange={(e) => setFormData({ ...formData, marks: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Name
                      </label>
                      <input
                        type="text"
                        value={formData.subjectName || ''}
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
                        value={formData.className || ''}
                        onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={isCreating} className="w-full">
                    {isCreating ? 'Adding...' : 'Add Question'}
                  </Button>
                </form>
              </div>
            )}

            <div className="bg-white shadow rounded-lg overflow-hidden">
              {isLoading ? (
                <div className="p-6 text-center text-gray-500">Loading questions...</div>
              ) : questionsData?.content && questionsData.content.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Question
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Difficulty
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Marks
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Usage
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {questionsData.content.map((question: any) => (
                        <tr key={question.id}>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            <div className="max-w-xs truncate">{question.questionText}</div>
                            {question.subjectName && (
                              <div className="text-xs text-gray-500">{question.subjectName}</div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {question.questionType.replace(/_/g, ' ')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getDifficultyColor(question.difficultyLevel)}`}>
                              {question.difficultyLevel.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {question.marks}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(question.status)}`}>
                              {question.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {question.usageCount || 0} times
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 text-center text-gray-500">No questions found</div>
              )}

              {questionsData && questionsData.totalPages > 1 && (
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <Button onClick={() => setPage(page - 1)} disabled={page === 0}>
                      Previous
                    </Button>
                    <Button onClick={() => setPage(page + 1)} disabled={page >= questionsData.totalPages - 1}>
                      Next
                    </Button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing page <span className="font-medium">{page + 1}</span> of{' '}
                        <span className="font-medium">{questionsData.totalPages}</span>
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <Button onClick={() => setPage(page - 1)} disabled={page === 0} className="mr-2">
                          Previous
                        </Button>
                        <Button onClick={() => setPage(page + 1)} disabled={page >= questionsData.totalPages - 1}>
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
