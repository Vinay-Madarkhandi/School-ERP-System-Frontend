'use client';

import { useState } from 'react';
import { useDocuments, useDocumentMutations } from '@/hooks/use-documents';
import { DocumentStatus } from '@/types/document';

export default function DocumentsPage() {
    const [schoolId] = useState('sample-school-id');
    const { data: documents, isLoading } = useDocuments(schoolId);

    const getStatusColor = (status: DocumentStatus) => {
        const colors = {
            [DocumentStatus.DRAFT]: 'bg-gray-100 text-gray-800',
            [DocumentStatus.PENDING_APPROVAL]: 'bg-yellow-100 text-yellow-800',
            [DocumentStatus.APPROVED]: 'bg-blue-100 text-blue-800',
            [DocumentStatus.GENERATED]: 'bg-green-100 text-green-800',
            [DocumentStatus.ISSUED]: 'bg-purple-100 text-purple-800',
            [DocumentStatus.REJECTED]: 'bg-red-100 text-red-800',
            [DocumentStatus.CANCELLED]: 'bg-gray-100 text-gray-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Document Management</h1>
                <div className="flex gap-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        Generate LC
                    </button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                        Generate Bonafide
                    </button>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                        Generate ID Card
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading documents...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {documents?.map((doc) => (
                        <div key={doc.id} className="bg-white border rounded-lg p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <span className="text-gray-500 font-mono text-sm">{doc.documentNumber}</span>
                                    <h3 className="text-lg font-semibold mt-1">{doc.title}</h3>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(doc.status)}`}>
                                    {doc.status}
                                </span>
                            </div>
                            <div className="space-y-2 text-sm text-gray-700">
                                <div>
                                    <span className="font-medium">Type:</span> {doc.documentType.replace(/_/g, ' ')}
                                </div>
                                <div>
                                    <span className="font-medium">Student:</span> {doc.studentName || 'N/A'}
                                </div>
                                <div>
                                    <span className="font-medium">Class:</span> {doc.className || 'N/A'}
                                </div>
                                <div>
                                    <span className="font-medium">Downloads:</span> {doc.downloadCount}
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <button className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                                    View
                                </button>
                                <button className="flex-1 bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                                    Download
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
