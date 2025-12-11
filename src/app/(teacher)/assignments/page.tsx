'use client';

import { useState } from 'react';
import { useAssignments, useAssignmentMutations } from '@/hooks/use-assignments';
import { AssignmentRequest, AssignmentStatus } from '@/types/assignment';

export default function AssignmentsPage() {
    const [schoolId] = useState('sample-school-id');
    const [page, setPage] = useState(0);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: assignmentsData, isLoading } = useAssignments(schoolId, page, 20);
    const { createAssignment, publishAssignment, deleteAssignment, isCreating } = useAssignmentMutations();

    const [formData, setFormData] = useState<AssignmentRequest>({
        schoolId: schoolId,
        title: '',
        description: '',
        instructions: '',
        subjectName: '',
        className: '',
        totalMarks: 100,
        passingMarks: 40,
        assignmentType: 'HOMEWORK',
        dueDate: '',
        allowLateSubmission: false,
        maxFileSizeMb: 10,
        maxFiles: 5,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createAssignment.mutate(
            {
                data: formData,
                teacherId: 'teacher-id',
                teacherName: 'Teacher Name',
            },
            {
                onSuccess: () => {
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        title: '',
                        description: '',
                        instructions: '',
                        subjectName: '',
                        className: '',
                        totalMarks: 100,
                        passingMarks: 40,
                        assignmentType: 'HOMEWORK',
                        dueDate: '',
                        allowLateSubmission: false,
                        maxFileSizeMb: 10,
                        maxFiles: 5,
                    });
                },
            }
        );
    };

    const handlePublish = (id: string) => {
        publishAssignment.mutate({ id, publishedBy: 'teacher-id' });
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this assignment?')) {
            deleteAssignment.mutate(id);
        }
    };

    const getStatusColor = (status: AssignmentStatus) => {
        switch (status) {
            case AssignmentStatus.DRAFT:
                return 'bg-gray-100 text-gray-800';
            case AssignmentStatus.PUBLISHED:
                return 'bg-green-100 text-green-800';
            case AssignmentStatus.CLOSED:
                return 'bg-red-100 text-red-800';
            case AssignmentStatus.ARCHIVED:
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Assignments</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Create Assignment
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading assignments...</div>
            ) : (
                <div className="grid gap-4">
                    {assignmentsData?.content?.map((assignment) => (
                        <div key={assignment.id} className="bg-white border rounded-lg p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold mb-2">{assignment.title}</h3>
                                    <p className="text-gray-600 mb-2">{assignment.description}</p>
                                    <div className="flex gap-4 text-sm text-gray-500">
                                        <span>Subject: {assignment.subjectName}</span>
                                        <span>Class: {assignment.className}</span>
                                        <span>Total Marks: {assignment.totalMarks}</span>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(assignment.status)}`}>
                                    {assignment.status}
                                </span>
                            </div>

                            <div className="flex gap-2 text-sm text-gray-600 mb-4">
                                {assignment.dueDate && (
                                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                                )}
                                <span>Submissions: {assignment.totalSubmissions || 0}</span>
                                <span>Graded: {assignment.gradedSubmissions || 0}</span>
                            </div>

                            <div className="flex gap-2">
                                {assignment.status === AssignmentStatus.DRAFT && (
                                    <button
                                        onClick={() => handlePublish(assignment.id)}
                                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                                    >
                                        Publish
                                    </button>
                                )}
                                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                                    View Submissions
                                </button>
                                <button
                                    onClick={() => handleDelete(assignment.id)}
                                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Create Assignment</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Instructions</label>
                                <textarea
                                    value={formData.instructions}
                                    onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Subject</label>
                                    <input
                                        type="text"
                                        value={formData.subjectName}
                                        onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Class</label>
                                    <input
                                        type="text"
                                        value={formData.className}
                                        onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Total Marks *</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.totalMarks}
                                        onChange={(e) =>
                                            setFormData({ ...formData, totalMarks: Number(e.target.value) })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Passing Marks</label>
                                    <input
                                        type="number"
                                        value={formData.passingMarks}
                                        onChange={(e) =>
                                            setFormData({ ...formData, passingMarks: Number(e.target.value) })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Due Date</label>
                                <input
                                    type="datetime-local"
                                    value={formData.dueDate}
                                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.allowLateSubmission}
                                    onChange={(e) =>
                                        setFormData({ ...formData, allowLateSubmission: e.target.checked })
                                    }
                                    className="mr-2"
                                />
                                <label className="text-sm">Allow Late Submission</label>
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
                                    disabled={isCreating}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreating ? 'Creating...' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
