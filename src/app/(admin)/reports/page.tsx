'use client';

import { useState } from 'react';
import { useDashboardStats, useAttendanceReport, useAcademicReport, useFinancialReport } from '@/hooks/use-reports';

export default function ReportsPage() {
    const [schoolId] = useState('sample-school-id');
    const [userId] = useState('user-id');
    const [userName] = useState('Admin User');
    const [activeTab, setActiveTab] = useState<'dashboard' | 'attendance' | 'academic' | 'financial'>('dashboard');

    const [attendanceParams, setAttendanceParams] = useState({
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        generate: false,
    });

    const [academicParams, setAcademicParams] = useState({
        academicYear: '2024-2025',
        generate: false,
    });

    const [financialParams, setFinancialParams] = useState({
        reportSubType: 'COLLECTION',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        generate: false,
    });

    const { data: dashboard, isLoading: dashboardLoading } = useDashboardStats(schoolId);
    const { data: attendanceReport, isLoading: attendanceLoading } = useAttendanceReport(
        schoolId,
        attendanceParams.startDate,
        attendanceParams.endDate,
        userId,
        userName,
        attendanceParams.generate
    );
    const { data: academicReport, isLoading: academicLoading } = useAcademicReport(
        schoolId,
        academicParams.academicYear,
        userId,
        userName,
        academicParams.generate
    );
    const { data: financialReport, isLoading: financialLoading } = useFinancialReport(
        schoolId,
        financialParams.reportSubType,
        financialParams.startDate,
        financialParams.endDate,
        userId,
        userName,
        financialParams.generate
    );

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

            <div className="flex gap-2 mb-6 border-b">
                {['dashboard', 'attendance', 'academic', 'financial'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-4 py-2 font-medium capitalize ${
                            activeTab === tab
                                ? 'border-b-2 border-blue-600 text-blue-600'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'dashboard' && (
                <div>
                    {dashboardLoading ? (
                        <div>Loading dashboard...</div>
                    ) : dashboard ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-semibold mb-4 text-blue-600">Students</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Total:</span>
                                        <span className="font-bold">{dashboard.students.total}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Active:</span>
                                        <span className="font-bold text-green-600">{dashboard.students.active}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>New This Month:</span>
                                        <span className="font-bold">{dashboard.students.newThisMonth}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-semibold mb-4 text-purple-600">Staff</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Total:</span>
                                        <span className="font-bold">{dashboard.staff.total}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Teaching:</span>
                                        <span className="font-bold">{dashboard.staff.teaching}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>On Leave:</span>
                                        <span className="font-bold text-orange-600">{dashboard.staff.onLeave}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-semibold mb-4 text-green-600">Attendance</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Today:</span>
                                        <span className="font-bold">{dashboard.attendance.todayPercentage}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Present:</span>
                                        <span className="font-bold text-green-600">{dashboard.attendance.presentToday}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Monthly Avg:</span>
                                        <span className="font-bold">{dashboard.attendance.monthlyAverage}%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-semibold mb-4 text-indigo-600">Academic</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Total Courses:</span>
                                        <span className="font-bold">{dashboard.academic.totalCourses}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Active:</span>
                                        <span className="font-bold text-green-600">{dashboard.academic.activeCourses}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Upcoming Exams:</span>
                                        <span className="font-bold">{dashboard.academic.upcomingExams}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-semibold mb-4 text-emerald-600">Financial</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Collected:</span>
                                        <span className="font-bold">₹{dashboard.financial.totalCollected.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Dues:</span>
                                        <span className="font-bold text-red-600">₹{dashboard.financial.totalDues.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Collection %:</span>
                                        <span className="font-bold">{dashboard.financial.collectionPercentage}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            )}

            {activeTab === 'attendance' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Attendance Report</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Start Date</label>
                            <input
                                type="date"
                                value={attendanceParams.startDate}
                                onChange={(e) => setAttendanceParams({ ...attendanceParams, startDate: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">End Date</label>
                            <input
                                type="date"
                                value={attendanceParams.endDate}
                                onChange={(e) => setAttendanceParams({ ...attendanceParams, endDate: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={() => setAttendanceParams({ ...attendanceParams, generate: true })}
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Generate Report
                            </button>
                        </div>
                    </div>

                    {attendanceLoading && <div>Generating report...</div>}
                    {attendanceReport && (
                        <div className="mt-6">
                            <h3 className="text-xl font-semibold mb-4">Summary</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Students</div>
                                    <div className="text-2xl font-bold">{attendanceReport.summary.totalStudents}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Average Attendance</div>
                                    <div className="text-2xl font-bold text-green-600">{attendanceReport.summary.averageAttendance}%</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Present</div>
                                    <div className="text-2xl font-bold">{attendanceReport.summary.totalPresent}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'academic' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Academic Report</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Academic Year</label>
                            <input
                                type="text"
                                value={academicParams.academicYear}
                                onChange={(e) => setAcademicParams({ ...academicParams, academicYear: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={() => setAcademicParams({ ...academicParams, generate: true })}
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Generate Report
                            </button>
                        </div>
                    </div>

                    {academicLoading && <div>Generating report...</div>}
                    {academicReport && (
                        <div className="mt-6">
                            <h3 className="text-xl font-semibold mb-4">Summary</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Students</div>
                                    <div className="text-2xl font-bold">{academicReport.summary.totalStudents}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Average Score</div>
                                    <div className="text-2xl font-bold">{academicReport.summary.averageScore}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Pass %</div>
                                    <div className="text-2xl font-bold text-green-600">{academicReport.summary.passPercentage}%</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Toppers</div>
                                    <div className="text-2xl font-bold">{academicReport.summary.toppers}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'financial' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Financial Report</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Report Type</label>
                            <select
                                value={financialParams.reportSubType}
                                onChange={(e) => setFinancialParams({ ...financialParams, reportSubType: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="COLLECTION">Collection</option>
                                <option value="DUES">Dues</option>
                                <option value="SUMMARY">Summary</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Start Date</label>
                            <input
                                type="date"
                                value={financialParams.startDate}
                                onChange={(e) => setFinancialParams({ ...financialParams, startDate: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">End Date</label>
                            <input
                                type="date"
                                value={financialParams.endDate}
                                onChange={(e) => setFinancialParams({ ...financialParams, endDate: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={() => setFinancialParams({ ...financialParams, generate: true })}
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Generate Report
                            </button>
                        </div>
                    </div>

                    {financialLoading && <div>Generating report...</div>}
                    {financialReport && (
                        <div className="mt-6">
                            <h3 className="text-xl font-semibold mb-4">Summary</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Expected</div>
                                    <div className="text-2xl font-bold">₹{financialReport.summary.totalExpected.toLocaleString()}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Collected</div>
                                    <div className="text-2xl font-bold text-green-600">₹{financialReport.summary.totalCollected.toLocaleString()}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Total Dues</div>
                                    <div className="text-2xl font-bold text-red-600">₹{financialReport.summary.totalDues.toLocaleString()}</div>
                                </div>
                                <div className="border p-4 rounded">
                                    <div className="text-sm text-gray-600">Collection %</div>
                                    <div className="text-2xl font-bold">{financialReport.summary.collectionPercentage}%</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
