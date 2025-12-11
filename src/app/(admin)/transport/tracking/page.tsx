'use client';

import { useState, useEffect } from 'react';
import { useBuses, useBusTracking } from '@/hooks/use-transport';

export default function TrackingPage() {
    const [schoolId] = useState('sample-school-id');
    const [selectedBusId, setSelectedBusId] = useState<string | null>(null);

    const { data: buses } = useBuses(schoolId);
    const { data: tracking, refetch } = useBusTracking(selectedBusId || '');

    useEffect(() => {
        if (buses && buses.length > 0 && !selectedBusId) {
            setSelectedBusId(buses[0].id);
        }
    }, [buses, selectedBusId]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (selectedBusId) {
                refetch();
            }
        }, 5000);
        return () => clearInterval(interval);
    }, [selectedBusId, refetch]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'MOVING':
                return 'bg-green-100 text-green-800';
            case 'STOPPED':
                return 'bg-yellow-100 text-yellow-800';
            case 'IDLE':
                return 'bg-blue-100 text-blue-800';
            case 'OFFLINE':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Live GPS Tracking</h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow p-4">
                        <h2 className="text-lg font-semibold mb-4">Select Bus</h2>
                        <div className="space-y-2">
                            {buses?.map((bus) => (
                                <button
                                    key={bus.id}
                                    onClick={() => setSelectedBusId(bus.id)}
                                    className={`w-full text-left p-3 rounded border ${
                                        selectedBusId === bus.id
                                            ? 'bg-blue-50 border-blue-500'
                                            : 'hover:bg-gray-50'
                                    }`}
                                >
                                    <div className="font-medium">{bus.busName || bus.busNumber}</div>
                                    <div className="text-sm text-gray-500">{bus.registrationNumber}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Bus Location</h2>
                            {tracking && (
                                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(tracking.trackingStatus)}`}>
                                    {tracking.trackingStatus}
                                </span>
                            )}
                        </div>

                        {tracking ? (
                            <>
                                <div className="bg-gray-100 rounded-lg h-96 mb-4 flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-gray-600 mb-2">Map Integration</p>
                                        <p className="text-sm text-gray-500">
                                            Lat: {tracking.latitude}, Lng: {tracking.longitude}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Integrate with Google Maps, Mapbox, or Leaflet
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-gray-50 p-4 rounded">
                                        <p className="text-sm text-gray-600">Speed</p>
                                        <p className="text-xl font-semibold">{tracking.speed?.toFixed(1) || 0} km/h</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded">
                                        <p className="text-sm text-gray-600">Heading</p>
                                        <p className="text-xl font-semibold">{tracking.heading?.toFixed(0) || 0}°</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded">
                                        <p className="text-sm text-gray-600">Students</p>
                                        <p className="text-xl font-semibold">{tracking.studentsOnBoard || 0}</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded">
                                        <p className="text-sm text-gray-600">Ignition</p>
                                        <p className="text-xl font-semibold">
                                            {tracking.ignitionStatus ? 'ON' : 'OFF'}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 text-sm text-gray-500">
                                    Last updated: {new Date(tracking.gpsTimestamp).toLocaleString()}
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-12 text-gray-500">
                                <p>Select a bus to view tracking information</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
