'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useAttendanceMutations, useClassAttendance } from '@/hooks/use-attendance';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { AttendanceStatus, BulkAttendanceMarkRequest } from '@/types/attendance';

export default function MarkAttendancePage() {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceStatus>>({});
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: classAttendance } = useClassAttendance(selectedClass, selectedDate);
  const { markBulkAttendance, isBulkMarking } = useAttendanceMutations();

  useEffect(() => {
    if (classAttendance) {
      const records: Record<string, AttendanceStatus> = {};
      classAttendance.forEach((att) => {
        records[att.studentId] = att.status;
      });
      setAttendanceRecords(records);
    }
  }, [classAttendance]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSubmit = () => {
    if (!selectedClass || !schoolId) return;

    const request: BulkAttendanceMarkRequest = {
      schoolId,
      classId: selectedClass,
      attendanceDate: selectedDate,
      attendanceRecords: Object.entries(attendanceRecords).map(([studentId, status]) => ({
        schoolId,
        studentId,
        classId: selectedClass,
        attendanceDate: selectedDate,
        status,
      })),
    };

    markBulkAttendance(request);
  };

  const getStatusColor = (status: AttendanceStatus) => {
    const colors: Record<AttendanceStatus, string> = {
      [AttendanceStatus.PRESENT]: 'bg-green-500 hover:bg-green-600',
      [AttendanceStatus.ABSENT]: 'bg-red-500 hover:bg-red-600',
      [AttendanceStatus.LATE]: 'bg-yellow-500 hover:bg-yellow-600',
      [AttendanceStatus.HALF_DAY]: 'bg-orange-500 hover:bg-orange-600',
      [AttendanceStatus.EXCUSED]: 'bg-blue-500 hover:bg-blue-600',
      [AttendanceStatus.SICK_LEAVE]: 'bg-purple-500 hover:bg-purple-600',
      [AttendanceStatus.ON_LEAVE]: 'bg-gray-500 hover:bg-gray-600',
    };
    return colors[status] || 'bg-gray-300';
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Mark Attendance</h1>

            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Class
                  </label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select a class...</option>
                    <option value="class-1">Class 1A</option>
                    <option value="class-2">Class 2B</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    onClick={handleSubmit}
                    disabled={!selectedClass || isBulkMarking}
                    className="w-full"
                  >
                    {isBulkMarking ? 'Saving...' : 'Save Attendance'}
                  </Button>
                </div>
              </div>
            </div>

            {selectedClass && (
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Student List</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Click on status buttons to mark attendance
                  </p>
                </div>

                <div className="divide-y divide-gray-200">
                  {['student-1', 'student-2', 'student-3'].map((studentId, index) => (
                    <div key={studentId} className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 font-medium">{index + 1}</span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            Student Name {index + 1}
                          </div>
                          <div className="text-sm text-gray-500">Roll No: {index + 1}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {Object.values(AttendanceStatus).map((status) => (
                          <button
                            key={status}
                            onClick={() => handleStatusChange(studentId, status)}
                            className={`px-3 py-1 text-xs font-medium text-white rounded ${
                              attendanceRecords[studentId] === status
                                ? getStatusColor(status)
                                : 'bg-gray-300 hover:bg-gray-400'
                            }`}
                          >
                            {status.replace(/_/g, ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
