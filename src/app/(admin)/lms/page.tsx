'use client';

import { useState } from 'react';
import { useCourses } from '@/hooks/use-lms';
import { CourseStatus, CourseLevel } from '@/types/lms';

export default function LMSPage() {
    const [schoolId] = useState('sample-school-id');
    const { data: courses, isLoading } = useCourses(schoolId);

    const getStatusColor = (status: CourseStatus) => {
        const colors = {
            [CourseStatus.DRAFT]: 'bg-gray-100 text-gray-800',
            [CourseStatus.PUBLISHED]: 'bg-green-100 text-green-800',
            [CourseStatus.ARCHIVED]: 'bg-yellow-100 text-yellow-800',
            [CourseStatus.INACTIVE]: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getLevelColor = (level: CourseLevel) => {
        const colors = {
            [CourseLevel.BEGINNER]: 'bg-blue-100 text-blue-800',
            [CourseLevel.INTERMEDIATE]: 'bg-purple-100 text-purple-800',
            [CourseLevel.ADVANCED]: 'bg-orange-100 text-orange-800',
            [CourseLevel.ALL_LEVELS]: 'bg-gray-100 text-gray-800',
        };
        return colors[level] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Learning Management System</h1>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Create Course
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-8">Loading courses...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses?.map((course) => (
                        <div
                            key={course.id}
                            className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            {course.thumbnailUrl ? (
                                <img
                                    src={course.thumbnailUrl}
                                    alt={course.courseName}
                                    className="w-full h-48 object-cover"
                                />
                            ) : (
                                <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                    <span className="text-white text-5xl">📚</span>
                                </div>
                            )}
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-mono text-gray-500">
                                        {course.courseCode}
                                    </span>
                                    <span className={`px-2 py-1 rounded text-xs ${getStatusColor(course.status)}`}>
                                        {course.status}
                                    </span>
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{course.courseName}</h3>
                                {course.description && (
                                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                        {course.description}
                                    </p>
                                )}
                                <div className="flex items-center gap-2 mb-3">
                                    <span className={`px-2 py-1 rounded text-xs ${getLevelColor(course.level)}`}>
                                        {course.level.replace('_', ' ')}
                                    </span>
                                    {course.isFeatured && (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                                            ⭐ Featured
                                        </span>
                                    )}
                                </div>
                                <div className="space-y-1 text-sm text-gray-600 mb-3">
                                    <div>👨‍🏫 {course.instructorName || 'Instructor'}</div>
                                    <div>👥 {course.enrolledCount} enrolled</div>
                                    {course.durationHours && <div>⏱️ {course.durationHours} hours</div>}
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700">
                                        View Course
                                    </button>
                                    <button className="flex-1 bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700">
                                        Enroll
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
