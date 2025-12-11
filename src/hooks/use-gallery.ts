'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { Album, AlbumRequest, Photo, PhotoRequest } from '@/types/gallery';

export function useAlbums(schoolId: string) {
    return useQuery({
        queryKey: ['albums', schoolId],
        queryFn: async () => {
            const response = await httpClient.get<Album[]>(
                `${API_ENDPOINTS.GALLERY.ALBUMS}?schoolId=${schoolId}`
            );
            return response;
        },
        enabled: !!schoolId,
    });
}

export function useAlbum(id: string) {
    return useQuery({
        queryKey: ['album', id],
        queryFn: async () => {
            const response = await httpClient.get<Album>(API_ENDPOINTS.GALLERY.ALBUM_BY_ID(id));
            return response;
        },
        enabled: !!id,
    });
}

export function useAlbumPhotos(albumId: string) {
    return useQuery({
        queryKey: ['photos', 'album', albumId],
        queryFn: async () => {
            const response = await httpClient.get<Photo[]>(
                API_ENDPOINTS.GALLERY.ALBUM_PHOTOS(albumId)
            );
            return response;
        },
        enabled: !!albumId,
    });
}

export function useGalleryMutations() {
    const queryClient = useQueryClient();

    const createAlbum = useMutation({
        mutationFn: async ({
            data,
            createdBy,
            createdByName,
        }: {
            data: AlbumRequest;
            createdBy: string;
            createdByName: string;
        }) => {
            const response = await httpClient.post<Album>(
                `${API_ENDPOINTS.GALLERY.CREATE_ALBUM}?createdBy=${createdBy}&createdByName=${createdByName}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['albums'] });
        },
    });

    const updateAlbum = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: AlbumRequest }) => {
            const response = await httpClient.put<Album>(
                API_ENDPOINTS.GALLERY.UPDATE_ALBUM(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['albums'] });
        },
    });

    const deleteAlbum = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.GALLERY.DELETE_ALBUM(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['albums'] });
        },
    });

    const uploadPhoto = useMutation({
        mutationFn: async ({
            albumId,
            data,
            uploadedBy,
            uploadedByName,
        }: {
            albumId: string;
            data: PhotoRequest;
            uploadedBy: string;
            uploadedByName: string;
        }) => {
            const response = await httpClient.post<Photo>(
                `${API_ENDPOINTS.GALLERY.UPLOAD_PHOTO(albumId)}?uploadedBy=${uploadedBy}&uploadedByName=${uploadedByName}`,
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['albums'] });
            queryClient.invalidateQueries({ queryKey: ['photos'] });
        },
    });

    const updatePhoto = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: PhotoRequest }) => {
            const response = await httpClient.put<Photo>(
                API_ENDPOINTS.GALLERY.UPDATE_PHOTO(id),
                data
            );
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['photos'] });
        },
    });

    const deletePhoto = useMutation({
        mutationFn: async (id: string) => {
            await httpClient.delete(API_ENDPOINTS.GALLERY.DELETE_PHOTO(id));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['photos'] });
            queryClient.invalidateQueries({ queryKey: ['albums'] });
        },
    });

    return {
        createAlbum,
        updateAlbum,
        deleteAlbum,
        uploadPhoto,
        updatePhoto,
        deletePhoto,
        isCreatingAlbum: createAlbum.isPending,
        isUpdatingAlbum: updateAlbum.isPending,
        isDeletingAlbum: deleteAlbum.isPending,
        isUploadingPhoto: uploadPhoto.isPending,
        isUpdatingPhoto: updatePhoto.isPending,
        isDeletingPhoto: deletePhoto.isPending,
    };
}
