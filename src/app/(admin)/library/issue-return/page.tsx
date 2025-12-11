'use client';

import { useState } from 'react';
import { useAvailableBooks, useOverdueBooks, useLibraryMutations } from '@/hooks/use-library';
import { BookIssueRequest, BookReturnRequest, IssueStatus } from '@/types/library';

export default function IssueReturnPage() {
    const [schoolId] = useState('sample-school-id');
    const [activeTab, setActiveTab] = useState<'issue' | 'return' | 'overdue'>('issue');

    const { data: availableBooks } = useAvailableBooks(schoolId);
    const { data: overdueBooks, isLoading: loadingOverdue } = useOverdueBooks(schoolId);
    const { issueBook, returnBook, isIssuingBook, isReturningBook } = useLibraryMutations();

    const [issueForm, setIssueForm] = useState<BookIssueRequest>({
        schoolId: schoolId,
        bookId: '',
        studentId: '',
        studentName: '',
        studentRollNumber: '',
        className: '',
        issuedByName: 'Librarian',
    });

    const [returnForm, setReturnForm] = useState<BookReturnRequest>({
        issueId: '',
        conditionOnReturn: 'Good',
    });

    const handleIssue = (e: React.FormEvent) => {
        e.preventDefault();
        issueBook.mutate(issueForm, {
            onSuccess: () => {
                alert('Book issued successfully!');
                setIssueForm({
                    schoolId: schoolId,
                    bookId: '',
                    studentId: '',
                    studentName: '',
                    studentRollNumber: '',
                    className: '',
                    issuedByName: 'Librarian',
                });
            },
            onError: (error: any) => {
                alert(error.message || 'Failed to issue book');
            },
        });
    };

    const handleReturn = (e: React.FormEvent) => {
        e.preventDefault();
        returnBook.mutate(returnForm, {
            onSuccess: () => {
                alert('Book returned successfully!');
                setReturnForm({ issueId: '', conditionOnReturn: 'Good' });
            },
            onError: (error: any) => {
                alert(error.message || 'Failed to return book');
            },
        });
    };

    const handleQuickReturn = (issueId: string) => {
        returnBook.mutate(
            { issueId, conditionOnReturn: 'Good' },
            {
                onSuccess: () => {
                    alert('Book returned successfully!');
                },
            }
        );
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Issue / Return Books</h1>

            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setActiveTab('issue')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'issue' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Issue Book
                </button>
                <button
                    onClick={() => setActiveTab('return')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'return' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Return Book
                </button>
                <button
                    onClick={() => setActiveTab('overdue')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'overdue' ? 'bg-red-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Overdue Books
                </button>
            </div>

            {activeTab === 'issue' && (
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Issue a Book</h2>
                    <form onSubmit={handleIssue} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Select Book *</label>
                            <select
                                required
                                value={issueForm.bookId}
                                onChange={(e) => setIssueForm({ ...issueForm, bookId: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="">Select a book...</option>
                                {availableBooks?.map((book) => (
                                    <option key={book.id} value={book.id}>
                                        {book.title} - {book.author} ({book.availableCopies} available)
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Student ID *</label>
                                <input
                                    type="text"
                                    required
                                    value={issueForm.studentId}
                                    onChange={(e) => setIssueForm({ ...issueForm, studentId: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    placeholder="Enter student ID"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Student Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={issueForm.studentName}
                                    onChange={(e) => setIssueForm({ ...issueForm, studentName: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Roll Number</label>
                                <input
                                    type="text"
                                    value={issueForm.studentRollNumber}
                                    onChange={(e) =>
                                        setIssueForm({ ...issueForm, studentRollNumber: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Class</label>
                                <input
                                    type="text"
                                    value={issueForm.className}
                                    onChange={(e) => setIssueForm({ ...issueForm, className: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isIssuingBook}
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isIssuingBook ? 'Issuing...' : 'Issue Book'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'return' && (
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Return a Book</h2>
                    <form onSubmit={handleReturn} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Issue ID *</label>
                            <input
                                type="text"
                                required
                                value={returnForm.issueId}
                                onChange={(e) => setReturnForm({ ...returnForm, issueId: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                                placeholder="Enter issue ID or scan barcode"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Book Condition</label>
                            <select
                                value={returnForm.conditionOnReturn}
                                onChange={(e) => setReturnForm({ ...returnForm, conditionOnReturn: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="Good">Good</option>
                                <option value="Fair">Fair</option>
                                <option value="Damaged">Damaged</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Remarks</label>
                            <textarea
                                value={returnForm.remarks || ''}
                                onChange={(e) => setReturnForm({ ...returnForm, remarks: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                                rows={3}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isReturningBook}
                            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50"
                        >
                            {isReturningBook ? 'Processing...' : 'Return Book'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'overdue' && (
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Overdue Books</h2>
                    {loadingOverdue ? (
                        <p>Loading...</p>
                    ) : overdueBooks && overdueBooks.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Book</th>
                                        <th className="px-4 py-2 text-left">Student</th>
                                        <th className="px-4 py-2 text-left">Due Date</th>
                                        <th className="px-4 py-2 text-left">Days Overdue</th>
                                        <th className="px-4 py-2 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {overdueBooks.map((issue) => (
                                        <tr key={issue.id} className="border-b">
                                            <td className="px-4 py-2">
                                                <div className="font-medium">{issue.bookTitle}</div>
                                                <div className="text-sm text-gray-500">{issue.bookAuthor}</div>
                                            </td>
                                            <td className="px-4 py-2">
                                                <div>{issue.studentName}</div>
                                                <div className="text-sm text-gray-500">
                                                    {issue.className} - {issue.studentRollNumber}
                                                </div>
                                            </td>
                                            <td className="px-4 py-2">{issue.dueDate}</td>
                                            <td className="px-4 py-2">
                                                <span className="text-red-600 font-semibold">
                                                    {issue.daysOverdue} days
                                                </span>
                                            </td>
                                            <td className="px-4 py-2">
                                                <button
                                                    onClick={() => handleQuickReturn(issue.id)}
                                                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                                                >
                                                    Return
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-gray-500">No overdue books found.</p>
                    )}
                </div>
            )}
        </div>
    );
}
