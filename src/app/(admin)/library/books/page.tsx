'use client';

import { useState } from 'react';
import { useBooks, useLibraryMutations } from '@/hooks/use-library';
import { BookRequest, BookCategory, BookStatus } from '@/types/library';

export default function BookCatalogPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const { data: books, isLoading } = useBooks(schoolId);
    const { createBook, deleteBook, isCreatingBook } = useLibraryMutations();

    const [formData, setFormData] = useState<BookRequest>({
        schoolId: schoolId,
        title: '',
        author: '',
        isbn: '',
        publisher: '',
        category: BookCategory.GENERAL,
        totalCopies: 1,
        shelfLocation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createBook.mutate(
            { data: formData, addedBy: 'admin-id' },
            {
                onSuccess: () => {
                    setShowCreateModal(false);
                    setFormData({
                        schoolId: schoolId,
                        title: '',
                        author: '',
                        isbn: '',
                        publisher: '',
                        category: BookCategory.GENERAL,
                        totalCopies: 1,
                        shelfLocation: '',
                    });
                },
            }
        );
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this book?')) {
            deleteBook.mutate(id);
        }
    };

    const getStatusColor = (status: BookStatus) => {
        switch (status) {
            case BookStatus.AVAILABLE:
                return 'bg-green-100 text-green-800';
            case BookStatus.ISSUED:
                return 'bg-blue-100 text-blue-800';
            case BookStatus.RESERVED:
                return 'bg-yellow-100 text-yellow-800';
            case BookStatus.LOST:
            case BookStatus.DAMAGED:
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredBooks = books?.filter(
        (book) =>
            book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.isbn?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Book Catalog</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Add Book
                </button>
            </div>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by title, author, or ISBN..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-96 border rounded-lg px-4 py-2"
                />
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading books...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredBooks?.map((book) => (
                        <div key={book.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold line-clamp-2">{book.title}</h3>
                                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(book.status)}`}>
                                    {book.status}
                                </span>
                            </div>
                            <p className="text-gray-600 text-sm mb-2">{book.author || 'Unknown Author'}</p>
                            <div className="text-sm text-gray-500 space-y-1">
                                {book.isbn && <p>ISBN: {book.isbn}</p>}
                                <p>Category: {book.category}</p>
                                <p>
                                    Available: {book.availableCopies}/{book.totalCopies}
                                </p>
                                {book.shelfLocation && <p>Location: {book.shelfLocation}</p>}
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                                    Issue
                                </button>
                                <button className="flex-1 bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(book.id)}
                                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">Add New Book</h2>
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

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Author</label>
                                    <input
                                        type="text"
                                        value={formData.author}
                                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">ISBN</label>
                                    <input
                                        type="text"
                                        value={formData.isbn}
                                        onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Publisher</label>
                                    <input
                                        type="text"
                                        value={formData.publisher}
                                        onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) =>
                                            setFormData({ ...formData, category: e.target.value as BookCategory })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    >
                                        {Object.values(BookCategory).map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat.replace('_', ' ')}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Total Copies</label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={formData.totalCopies}
                                        onChange={(e) =>
                                            setFormData({ ...formData, totalCopies: Number(e.target.value) })
                                        }
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Shelf Location</label>
                                    <input
                                        type="text"
                                        value={formData.shelfLocation}
                                        onChange={(e) => setFormData({ ...formData, shelfLocation: e.target.value })}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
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
                                    disabled={isCreatingBook}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isCreatingBook ? 'Adding...' : 'Add Book'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
