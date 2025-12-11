'use client';

import { useState } from 'react';
import { useAlbums, useGalleryMutations } from '@/hooks/use-gallery';
import { AlbumRequest, AlbumVisibility } from '@/types/gallery';

export default function GalleryPage() {
    const [schoolId] = useState('sample-school-id');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data: albums, isLoading } = useAlbums(schoolId);
    const { createAlbum, isCreatingAlbum } = useGalleryMutations();

    const [albumData, setAlbumData] = useState<AlbumRequest>({
        schoolId: schoolId,
        albumName: '',
        description: '',
        visibility: AlbumVisibility.PUBLIC,
    });

    const handleCreateAlbum = (e: React.FormEvent) => {
        e.preventDefault();
        createAlbum.mutate(
            {
                data: albumData,
                createdBy: 'user-id',
                createdByName: 'Admin User',
            },
            {
                onSuccess: () => {
                    alert('Album created successfully!');
                    setShowCreateModal(false);
                    setAlbumData({
                        schoolId: schoolId,
                        albumName: '',
                        description: '',
                        visibility: AlbumVisibility.PUBLIC,
                    });
                },
            }
        );
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Photo Gallery</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Create Album
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading albums...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {albums?.map((album) => (
                        <div
                            key={album.id}
                            className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                        >
                            {album.coverPhotoUrl ? (
                                <img
                                    src={album.coverPhotoUrl}
                                    alt={album.albumName}
                                    className="w-full h-48 object-cover"
                                />
                            ) : (
                                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-400 text-4xl">📷</span>
                                </div>
                            )}
                            <div className="p-4">
                                <h3 className="text-lg font-semibold mb-2">{album.albumName}</h3>
                                {album.description && (
                                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                        {album.description}
                                    </p>
                                )}
                                <div className="flex justify-between items-center text-sm text-gray-500">
                                    <span>{album.photoCount} photos</span>
                                    <span>{album.viewCount} views</span>
                                </div>
                                {album.eventDate && (
                                    <div className="mt-2 text-xs text-gray-500">
                                        📅 {new Date(album.eventDate).toLocaleDateString()}
                                    </div>
                                )}
                                {album.isFeatured && (
                                    <div className="mt-2">
                                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                                            ⭐ Featured
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">Create New Album</h2>
                        <form onSubmit={handleCreateAlbum} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Album Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={albumData.albumName}
                                    onChange={(e) =>
                                        setAlbumData({ ...albumData, albumName: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={albumData.description}
                                    onChange={(e) =>
                                        setAlbumData({ ...albumData, description: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Visibility</label>
                                <select
                                    value={albumData.visibility}
                                    onChange={(e) =>
                                        setAlbumData({
                                            ...albumData,
                                            visibility: e.target.value as AlbumVisibility,
                                        })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                >
                                    <option value={AlbumVisibility.PUBLIC}>Public</option>
                                    <option value={AlbumVisibility.SCHOOL_ONLY}>School Only</option>
                                    <option value={AlbumVisibility.CLASS_ONLY}>Class Only</option>
                                    <option value={AlbumVisibility.STAFF_ONLY}>Staff Only</option>
                                    <option value={AlbumVisibility.PRIVATE}>Private</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Event Date</label>
                                <input
                                    type="date"
                                    value={albumData.eventDate || ''}
                                    onChange={(e) =>
                                        setAlbumData({ ...albumData, eventDate: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Location</label>
                                <input
                                    type="text"
                                    value={albumData.location || ''}
                                    onChange={(e) =>
                                        setAlbumData({ ...albumData, location: e.target.value })
                                    }
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>
                            <div className="flex gap-2 pt-4">
                                <button
                                    type="submit"
                                    disabled={isCreatingAlbum}
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                                >
                                    {isCreatingAlbum ? 'Creating...' : 'Create Album'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
