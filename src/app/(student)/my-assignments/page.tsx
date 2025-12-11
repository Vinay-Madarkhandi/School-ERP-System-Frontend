'use client';

import { useState } from 'react';
import { useUpcomingAssignments, useAssignmentMutations } from '@/hooks/use-assignments';
import { SubmissionRequest, AssignmentStatus } from '@/types/assignment';

export default function StudentAssignmentsPage() {
    const [schoolId] = useState('sample-school-id');
    const [classId] = useState('sample-class-id');
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);

    const { data: assignments, isLoading } = useUpcomingAssignments(schoolId, classId);
    const { submitAssignment, isSubmitting } = useAssignmentMutations();

    const [submissionData, setSubmissionData] = useState<SubmissionRequest>({
        assignmentId: '',
        studentId: 'student-id',
        submissionText: '',
        submissionFiles: [],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAssignment) return;

        submitAssignment.mutate(
            {
                id: selectedAssignment,
                data: submissionData,
                studentName: 'Student Name',
                rollNumber: 'ROLL001',
            },
            {
                onSuccess: () => {
                    setShowSubmitModal(false);
                    setSelectedAssignment(null);
                    setSubmissionData({
                        assignmentId: '',
                        studentId: 'student-id',
                        submissionText: '',
                        submissionFiles: [],
                    });
                },
            }
        );
    };

    const openSubmitModal = (assignmentId: string) => {
        setSelectedAssignment(assignmentId);
        setSubmissionData({
            ...submissionData,
            assignmentId: assignmentId,
        });
        setShowSubmitModal(true);
    };

    const getDaysUntilDue = (dueDate: string) => {
        const due = new Date(dueDate);
        const now = new Date();
        const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        return diff;
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">My Assignments</h1>

            {isLoading ? (
                <div className="text-center py-8">Loading assignments...</div>
            ) : (
                <div className="grid gap-4">
                    {assignments?.map((assignment) => {
                        const daysLeft = assignment.dueDate ? getDaysUntilDue(assignment.dueDate) : null;
                        const isOverdue = daysLeft !== null && daysLeft < 0;

                        return (
                            <div
                                key={assignment.id}
                                className={`bg-white border rounded-lg p-6 shadow-sm ${
                                    isOverdue ? 'border-red-300' : ''
                                }`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold mb-2">{assignment.title}</h3>
                                        <p className="text-gray-600 mb-2">{assignment.description}</p>
                                        <div className="flex gap-4 text-sm text-gray-500">
                                            <span>Subject: {assignment.subjectName}</span>
                                            <span>Total Marks: {assignment.totalMarks}</span>
                                        </div>
                                    </div>
                                    {isOverdue ? (
                                        <span className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-800">
                                            Overdue
                                        </span>
                                    ) : daysLeft !== null && daysLeft <= 3 ? (
                                        <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                                            Due Soon
                                        </span>
                                    ) : (
                                        <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                                            Active
                                        </span>
                                    )}
                                </div>

                                {assignment.instructions && (
                                    <div className="mb-4 p-3 bg-gray-50 rounded">
                                        <p className="text-sm font-medium mb-1">Instructions:</p>
                                        <p className="text-sm text-gray-700">{assignment.instructions}</p>
                                    </div>
                                )}

                                <div className="flex gap-4 text-sm mb-4">
                                    {assignment.dueDate && (
                                        <div>
                                            <span className="font-medium">Due Date: </span>
                                            <span className={isOverdue ? 'text-red-600' : ''}>
                                                {new Date(assignment.dueDate).toLocaleString()}
                                            </span>
                                            {daysLeft !== null && !isOverdue && (
                                                <span className="ml-2 text-gray-500">({daysLeft} days left)</span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openSubmitModal(assignment.id)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                    >
                                        Submit Assignment
                                    </button>
                                    {assignment.attachmentUrls && assignment.attachmentUrls.length > 0 && (
                                        <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50">
                                            View Attachments
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {assignments?.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                            <p className="text-lg">No assignments available at the moment.</p>
                        </div>
                    )}
                </div>
            )}

            {showSubmitModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
                        <h2 className="text-2xl font-bold mb-4">Submit Assignment</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Your Answer/Solution *</label>
                                <textarea
                                    required
                                    value={submissionData.submissionText}
                                    onChange={(e) =>
                                        setSubmissionData({ ...submissionData, submissionText: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                    rows={8}
                                    placeholder="Write your answer here..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Attach Files (Optional)</label>
                                <input
                                    type="file"
                                    multiple
                                    className="w-full border rounded px-3 py-2"
                                    onChange={(e) => {
                                        const files = Array.from(e.target.files || []);
                                        setSubmissionData({
                                            ...submissionData,
                                            submissionFiles: files.map((f) => f.name),
                                        });
                                    }}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    You can upload multiple files. Maximum file size: 10MB per file.
                                </p>
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowSubmitModal(false);
                                        setSelectedAssignment(null);
                                    }}
                                    className="px-4 py-2 border rounded hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
