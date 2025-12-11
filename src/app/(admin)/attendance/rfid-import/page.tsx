'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useAttendanceMutations } from '@/hooks/use-attendance';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { RFIDImportRequest } from '@/types/attendance';

export default function RFIDImportPage() {
  const [importDate, setImportDate] = useState(new Date().toISOString().split('T')[0]);
  const [csvData, setCsvData] = useState('');
  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';
  const { importRFID, isImporting } = useAttendanceMutations();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setCsvData(text);
      };
      reader.readAsText(file);
    }
  };

  const handleImport = () => {
    if (!csvData || !schoolId) return;

    const lines = csvData.split('\n').filter(line => line.trim());
    const rfidRecords = lines.slice(1).map(line => {
      const [rfidTag, studentId, checkInTime, checkOutTime, temperature] = line.split(',');
      return {
        rfidTag: rfidTag.trim(),
        studentId: studentId.trim(),
        checkInTime: checkInTime?.trim(),
        checkOutTime: checkOutTime?.trim(),
        temperature: temperature ? parseFloat(temperature.trim()) : undefined,
      };
    });

    const request: RFIDImportRequest = {
      schoolId,
      importDate,
      rfidRecords,
    };

    importRFID(request);
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">RFID Attendance Import</h1>

            <div className="bg-white shadow rounded-lg p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Import Date
                </label>
                <input
                  type="date"
                  value={importDate}
                  onChange={(e) => setImportDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload CSV File
                </label>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="mt-2 text-sm text-gray-500">
                  CSV format: rfidTag, studentId, checkInTime, checkOutTime, temperature
                </p>
              </div>

              {csvData && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preview
                  </label>
                  <div className="bg-gray-50 p-4 rounded border border-gray-200 max-h-64 overflow-auto">
                    <pre className="text-xs text-gray-700">{csvData}</pre>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  onClick={handleImport}
                  disabled={!csvData || isImporting}
                  className="flex-1"
                >
                  {isImporting ? 'Importing...' : 'Import Attendance'}
                </Button>
                <Button
                  onClick={() => setCsvData('')}
                  disabled={!csvData}
                  className="flex-1 bg-gray-500 hover:bg-gray-600"
                >
                  Clear
                </Button>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Instructions:</h3>
              <ul className="text-sm text-blue-800 list-disc list-inside space-y-1">
                <li>Prepare a CSV file with RFID attendance data</li>
                <li>First row should be headers: rfidTag, studentId, checkInTime, checkOutTime, temperature</li>
                <li>Times should be in HH:MM format (e.g., 08:30)</li>
                <li>Temperature is optional</li>
                <li>The system will automatically mark students as PRESENT based on RFID data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
