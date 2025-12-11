export enum BusStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    MAINTENANCE = 'MAINTENANCE',
    OUT_OF_SERVICE = 'OUT_OF_SERVICE',
}

export enum RouteStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    SUSPENDED = 'SUSPENDED',
}

export enum TrackingStatus {
    MOVING = 'MOVING',
    STOPPED = 'STOPPED',
    IDLE = 'IDLE',
    OFFLINE = 'OFFLINE',
}

export enum ShiftType {
    MORNING = 'MORNING',
    AFTERNOON = 'AFTERNOON',
    BOTH = 'BOTH',
}

export interface Bus {
    id: string;
    schoolId: string;
    busNumber: string;
    registrationNumber: string;
    busName?: string;
    capacity: number;
    currentOccupancy: number;
    driverId?: string;
    driverName?: string;
    driverPhone?: string;
    driverLicense?: string;
    conductorId?: string;
    conductorName?: string;
    conductorPhone?: string;
    busModel?: string;
    manufactureYear?: number;
    insuranceNumber?: string;
    insuranceExpiry?: string;
    fitnessCertificate?: string;
    fitnessExpiry?: string;
    pollutionCertificate?: string;
    pollutionExpiry?: string;
    gpsDeviceId?: string;
    gpsDeviceImei?: string;
    fuelType?: string;
    averageMileage?: number;
    lastServiceDate?: string;
    nextServiceDate?: string;
    status: BusStatus;
    features?: string[];
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface BusRequest {
    schoolId: string;
    busNumber: string;
    registrationNumber: string;
    busName?: string;
    capacity: number;
    driverId?: string;
    driverName?: string;
    driverPhone?: string;
    driverLicense?: string;
    conductorId?: string;
    conductorName?: string;
    conductorPhone?: string;
    busModel?: string;
    manufactureYear?: number;
    insuranceNumber?: string;
    insuranceExpiry?: string;
    fitnessCertificate?: string;
    fitnessExpiry?: string;
    pollutionCertificate?: string;
    pollutionExpiry?: string;
    gpsDeviceId?: string;
    gpsDeviceImei?: string;
    fuelType?: string;
    averageMileage?: number;
    lastServiceDate?: string;
    nextServiceDate?: string;
    status?: BusStatus;
    features?: string[];
    metadata?: Record<string, any>;
}

export interface RouteStop {
    id: string;
    routeId: string;
    stopName: string;
    stopAddress?: string;
    latitude: number;
    longitude: number;
    stopOrder: number;
    arrivalTime?: string;
    departureTime?: string;
    estimatedWaitTime?: number;
    distanceFromPrevious?: number;
    studentsCount?: number;
    isPickup?: boolean;
    isDrop?: boolean;
    landmarks?: string[];
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
}

export interface RouteStopRequest {
    stopName: string;
    stopAddress?: string;
    latitude: number;
    longitude: number;
    stopOrder: number;
    arrivalTime?: string;
    departureTime?: string;
    estimatedWaitTime?: number;
    distanceFromPrevious?: number;
    isPickup?: boolean;
    isDrop?: boolean;
    landmarks?: string[];
    metadata?: Record<string, any>;
}

export interface Route {
    id: string;
    schoolId: string;
    routeName: string;
    routeCode: string;
    busId?: string;
    startLocation?: string;
    startLatitude?: number;
    startLongitude?: number;
    endLocation?: string;
    endLatitude?: number;
    endLongitude?: number;
    totalDistance?: number;
    estimatedDuration?: number;
    shiftType: ShiftType;
    startTime?: string;
    endTime?: string;
    status: RouteStatus;
    totalStops?: number;
    totalStudents?: number;
    routePath?: Record<string, any>;
    fareAmount?: number;
    stops?: RouteStop[];
    metadata?: Record<string, any>;
    createdBy?: string;
    createdAt: string;
    updatedAt: string;
}

export interface RouteRequest {
    schoolId: string;
    routeName: string;
    routeCode: string;
    busId?: string;
    startLocation?: string;
    startLatitude?: number;
    startLongitude?: number;
    endLocation?: string;
    endLatitude?: number;
    endLongitude?: number;
    totalDistance?: number;
    estimatedDuration?: number;
    shiftType: ShiftType;
    startTime?: string;
    endTime?: string;
    status?: RouteStatus;
    routePath?: Record<string, any>;
    fareAmount?: number;
    stops?: RouteStopRequest[];
    metadata?: Record<string, any>;
}

export interface GPSTracking {
    id: string;
    busId: string;
    latitude: number;
    longitude: number;
    altitude?: number;
    speed?: number;
    heading?: number;
    accuracy?: number;
    gpsTimestamp: string;
    trackingStatus: TrackingStatus;
    ignitionStatus?: boolean;
    fuelLevel?: number;
    batteryLevel?: number;
    odometerReading?: number;
    currentRouteId?: string;
    nearestStopId?: string;
    distanceToNextStop?: number;
    etaToNextStop?: number;
    studentsOnBoard?: number;
    deviceInfo?: Record<string, any>;
    metadata?: Record<string, any>;
    createdAt: string;
}
