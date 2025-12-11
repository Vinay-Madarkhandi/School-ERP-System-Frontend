'use client';

import { useState } from 'react';
import { useIssuedBooks, useStudentReservations, useStudentFines, useLibraryMutations } from '@/hooks/use-library';
import { IssueStatus, ReservationStatus, FineStatus } from '@/types/library';

export default function MyBooksPage() {
    const [studentId] = useState('sample-student-id');
    const [activeTab, setActiveTab] = useState<'issued' | 'reservations' | 'fines'>('issued');

    const { data: issuedBooks, isLoading: loadingIssued } = useIssuedBooks(studentId);
    const { data: reservations, isLoading: loadingReservations } = useStudentReservations(studentId);
    const { data: fines, isLoading: loadingFines } = useStudentFines(studentId);
    const { renewBook, cancelReservation, isRenewingBook } = useLibraryMutations();

    const handleRenew = (issueId: string) => {
        renewBook.mutate(issueId, {
            onSuccess: () => {
                alert('Book renewed successfully!');
            },
            onError: (error: any) => {
                alert(error.message || 'Failed to renew book');
            },
        });
    };

    const handleCancelReservation = (id: string) => {
        if (confirm('Are you sure you want to cancel this reservation?')) {
            cancelReservation.mutate(id);
        }
    };

    const getStatusColor = (status: IssueStatus) => {
        switch (status) {
            case IssueStatus.ISSUED:
                return 'bg-blue-100 text-blue-800';
            case IssueStatus.RENEWED:
                return 'bg-green-100 text-green-800';
            case IssueStatus.OVERDUE:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getFineStatusColor = (status: FineStatus) => {
        switch (status) {
            case FineStatus.PENDING:
                return 'bg-red-100 text-red-800';
            case FineStatus.PAID:
                return 'bg-green-100 text-green-800';
            case FineStatus.PARTIALLY_PAID:
                return 'bg-yellow-100 text-yellow-800';
            case FineStatus.WAIVED:
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">My Library</h1>

            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setActiveTab('issued')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'issued' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Issued Books
                </button>
                <button
                    onClick={() => setActiveTab('reservations')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'reservations' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Reservations
                </button>
                <button
                    onClick={() => setActiveTab('fines')}
                    className={`px-4 py-2 rounded-lg ${
                        activeTab === 'fines' ? 'bg-red-600 text-white' : 'bg-gray-200'
                    }`}
                >
                    Fines
                </button>
            </div>

            {activeTab === 'issued' && (
                <div className="space-y-4">
                    {loadingIssued ? (
                        <p>Loading...</p>
                    ) : issuedBooks && issuedBooks.length > 0 ? (
                        issuedBooks.map((issue) => (
                            <div key={issue.id} className="bg-white rounded-lg shadow p-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-semibold">{issue.bookTitle}</h3>
                                        <p className="text-gray-600">{issue.bookAuthor}</p>
                                        <div className="mt-2 text-sm text-gray-500">
                                            <p>Issue Date: {issue.issueDate}</p>
                                            <p>Due Date: {issue.dueDate}</p>
                                            <p>Renewals: {issue.renewalCount}/{issue.maxRenewals}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`px-2 py-1 rounded text-sm ${getStatusColor(issue.status)}`}>
                                            {issue.status}
                                        </span>
                                        {issue.isOverdue && (
                                            <p className="text-red-600 text-sm mt-2">
                                                {issue.daysOverdue} days overdue
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {issue.renewalCount < issue.maxRenewals && !issue.isOverdue && (
                                    <button
                                        onClick={() => handleRenew(issue.id)}
                                        disabled={isRenewingBook}
                                        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                    >
                                        {isRenewingBook ? 'Renewing...' : 'Renew Book'}
                                    </button>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No books currently issued.</p>
                    )}
                </div>
            )}

            {activeTab === 'reservations' && (
                <div className="space-y-4">
                    {loadingReservations ? (
                        <p>Loading...</p>
                    ) : reservations && reservations.length > 0 ? (
                        reservations.map((reservation) => (
                            <div key={reservation.id} className="bg-white rounded-lg shadow p-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-semibold">{reservation.bookTitle}</h3>
                                        <div className="mt-2 text-sm text-gray-500">
                                            <p>Reserved: {new Date(reservation.reservationDate).toLocaleDateString()}</p>
                                            <p>Queue Position: #{reservation.queuePosition}</p>
                                            {reservation.expiryDate && (
                                                <p>Expires: {new Date(reservation.expiryDate).toLocaleDateString()}</p>
                                            )}
                                        </div>
                                    </div>
                                    <span
                                        className={`px-2 py-1 rounded text-sm ${
                                            reservation.status === ReservationStatus.PENDING
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-gray-100 text-gray-800'
                                        }`}
                                    >
                                        {reservation.status}
                                    </span>
                                </div>
                                {reservation.status === ReservationStatus.PENDING && (
                                    <button
                                        onClick={() => handleCancelReservation(reservation.id)}
                                        className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                    >
                                        Cancel Reservation
                                    </button>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No active reservations.</p>
                    )}
                </div>
            )}

            {activeTab === 'fines' && (
                <div className="space-y-4">
                    {loadingFines ? (
                        <p>Loading...</p>
                    ) : fines && fines.length > 0 ? (
                        <>
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                                <p className="text-yellow-800">
                                    Total Pending: ₹
                                    {fines
                                        .filter((f) => f.status === FineStatus.PENDING || f.status === FineStatus.PARTIALLY_PAID)
                                        .reduce((sum, f) => sum + f.pendingAmount, 0)
                                        .toFixed(2)}
                                </p>
                            </div>
                            {fines.map((fine) => (
                                <div key={fine.id} className="bg-white rounded-lg shadow p-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-medium">{fine.fineReason}</p>
                                            <div className="mt-2 text-sm text-gray-500">
                                                <p>Days Overdue: {fine.daysOverdue}</p>
                                                <p>Fine Amount: ₹{fine.fineAmount}</p>
                                                <p>Paid: ₹{fine.paidAmount}</p>
                                                <p className="font-semibold text-red-600">
                                                    Pending: ₹{fine.pendingAmount}
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded text-sm ${getFineStatusColor(fine.status)}`}>
                                            {fine.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <p className="text-gray-500">No fines.</p>
                    )}
                </div>
            )}
        </div>
    );
}
