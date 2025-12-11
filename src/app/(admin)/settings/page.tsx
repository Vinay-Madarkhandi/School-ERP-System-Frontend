'use client';

import { useState } from 'react';
import { useSchoolSettings, useAcademicYears, useClasses, useSubjects, useSettingsMutations } from '@/hooks/use-settings';
import { AcademicYearStatus } from '@/types/settings';

export default function SettingsPage() {
    const [schoolId] = useState('sample-school-id');
    const [activeTab, setActiveTab] = useState<'school' | 'academic' | 'classes' | 'subjects'>('school');

    const { data: schoolSettings, isLoading: settingsLoading } = useSchoolSettings(schoolId);
    const { data: academicYears, isLoading: yearsLoading } = useAcademicYears(schoolId);
    const { data: classes, isLoading: classesLoading } = useClasses(schoolId);
    const { data: subjects, isLoading: subjectsLoading } = useSubjects(schoolId);

    const getStatusColor = (status: AcademicYearStatus) => {
        const colors = {
            [AcademicYearStatus.UPCOMING]: 'bg-blue-100 text-blue-800',
            [AcademicYearStatus.ACTIVE]: 'bg-green-100 text-green-800',
            [AcademicYearStatus.COMPLETED]: 'bg-gray-100 text-gray-800',
            [AcademicYearStatus.ARCHIVED]: 'bg-yellow-100 text-yellow-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Settings & Configuration</h1>

            <div className="flex gap-2 mb-6 border-b">
                {['school', 'academic', 'classes', 'subjects'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-4 py-2 font-medium capitalize ${
                            activeTab === tab
                                ? 'border-b-2 border-blue-600 text-blue-600'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        {tab === 'academic' ? 'Academic Years' : tab}
                    </button>
                ))}
            </div>

            {activeTab === 'school' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">School Settings</h2>
                    {settingsLoading ? (
                        <div>Loading...</div>
                    ) : schoolSettings ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-blue-600">Basic Information</h3>
                                <div className="space-y-2">
                                    <div>
                                        <span className="text-sm text-gray-600">School Name:</span>
                                        <div className="font-medium">{schoolSettings.schoolName}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">School Code:</span>
                                        <div className="font-medium">{schoolSettings.schoolCode}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Email:</span>
                                        <div className="font-medium">{schoolSettings.email || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Phone:</span>
                                        <div className="font-medium">{schoolSettings.phone || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Board:</span>
                                        <div className="font-medium">{schoolSettings.board || 'N/A'}</div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-purple-600">Principal Information</h3>
                                <div className="space-y-2">
                                    <div>
                                        <span className="text-sm text-gray-600">Name:</span>
                                        <div className="font-medium">{schoolSettings.principalName || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Email:</span>
                                        <div className="font-medium">{schoolSettings.principalEmail || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Phone:</span>
                                        <div className="font-medium">{schoolSettings.principalPhone || 'N/A'}</div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-green-600">System Settings</h3>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" checked={schoolSettings.enableEmail} readOnly />
                                        <span>Email Notifications</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" checked={schoolSettings.enableSms} readOnly />
                                        <span>SMS Notifications</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" checked={schoolSettings.enableAttendanceAlerts} readOnly />
                                        <span>Attendance Alerts</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" checked={schoolSettings.enableFeeReminders} readOnly />
                                        <span>Fee Reminders</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-orange-600">Preferences</h3>
                                <div className="space-y-2">
                                    <div>
                                        <span className="text-sm text-gray-600">Currency:</span>
                                        <div className="font-medium">{schoolSettings.currency}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Timezone:</span>
                                        <div className="font-medium">{schoolSettings.timezone}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Date Format:</span>
                                        <div className="font-medium">{schoolSettings.dateFormat}</div>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-600">Time Format:</span>
                                        <div className="font-medium">{schoolSettings.timeFormat}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>No settings found</div>
                    )}
                </div>
            )}

            {activeTab === 'academic' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Academic Years</h2>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Add Academic Year
                        </button>
                    </div>
                    {yearsLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <div className="space-y-3">
                            {academicYears?.map((year) => (
                                <div key={year.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-lg font-semibold">{year.yearName}</h3>
                                                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(year.status)}`}>
                                                    {year.status}
                                                </span>
                                                {year.isCurrent && (
                                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-sm text-gray-600 mt-2">
                                                {new Date(year.startDate).toLocaleDateString()} - {new Date(year.endDate).toLocaleDateString()}
                                            </div>
                                            {year.description && (
                                                <div className="text-sm text-gray-500 mt-1">{year.description}</div>
                                            )}
                                        </div>
                                        <div className="text-right text-sm">
                                            {year.totalWorkingDays && (
                                                <div className="text-gray-600">
                                                    Working Days: <span className="font-semibold">{year.totalWorkingDays}</span>
                                                </div>
                                            )}
                                            {year.holidaysCount !== undefined && (
                                                <div className="text-gray-600">
                                                    Holidays: <span className="font-semibold">{year.holidaysCount}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'classes' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Classes</h2>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Add Class
                        </button>
                    </div>
                    {classesLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {classes?.map((cls) => (
                                <div key={cls.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-semibold">{cls.className}</h3>
                                        <span className={`px-2 py-1 rounded text-xs ${cls.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {cls.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-600 space-y-1">
                                        <div>Code: <span className="font-medium">{cls.classCode}</span></div>
                                        {cls.gradeLevel && <div>Grade: <span className="font-medium">{cls.gradeLevel}</span></div>}
                                        {cls.capacity && <div>Capacity: <span className="font-medium">{cls.capacity}</span></div>}
                                        {cls.roomNumber && <div>Room: <span className="font-medium">{cls.roomNumber}</span></div>}
                                        {cls.classTeacherName && (
                                            <div>Teacher: <span className="font-medium">{cls.classTeacherName}</span></div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'subjects' && (
                <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Subjects</h2>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Add Subject
                        </button>
                    </div>
                    {subjectsLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {subjects?.map((subject) => (
                                <div key={subject.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-semibold">{subject.subjectName}</h3>
                                        <span className={`px-2 py-1 rounded text-xs ${subject.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {subject.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-600 space-y-1">
                                        <div>Code: <span className="font-medium">{subject.subjectCode}</span></div>
                                        {subject.subjectType && <div>Type: <span className="font-medium">{subject.subjectType}</span></div>}
                                        {subject.totalMarks && (
                                            <div>
                                                Marks: <span className="font-medium">{subject.totalMarks}</span>
                                                {subject.passingMarks && <span> (Pass: {subject.passingMarks})</span>}
                                            </div>
                                        )}
                                        <div className="flex gap-2 mt-2">
                                            {subject.isElective && (
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Elective</span>
                                            )}
                                            {subject.isPractical && (
                                                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">Practical</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
