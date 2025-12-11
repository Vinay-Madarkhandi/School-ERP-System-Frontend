export const ROLES = {
    ADMIN: 'ROLE_ADMIN',
    PRINCIPAL: 'ROLE_PRINCIPAL',
    TEACHER: 'ROLE_TEACHER',
    STUDENT: 'ROLE_STUDENT',
    PARENT: 'ROLE_PARENT',
    TRANSPORT: 'ROLE_TRANSPORT',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

export function hasRole(userRole: string | undefined, allowedRoles: Role[]): boolean {
    if (!userRole) return false;
    return allowedRoles.includes(userRole as Role);
}

export function hasAnyRole(userRole: string | undefined, allowedRoles: Role[]): boolean {
    return hasRole(userRole, allowedRoles);
}

export function hasAllRoles(userRole: string | undefined, requiredRoles: Role[]): boolean {
    if (!userRole) return false;
    return requiredRoles.every(role => role === userRole);
}

export function canAccessSchool(userSchoolId: string | null | undefined, targetSchoolId: string): boolean {
    if (!userSchoolId) return false;
    return userSchoolId === targetSchoolId;
}

export function isAdmin(userRole: string | undefined): boolean {
    return userRole === ROLES.ADMIN;
}

export function isPrincipal(userRole: string | undefined): boolean {
    return userRole === ROLES.PRINCIPAL;
}

export function isTeacher(userRole: string | undefined): boolean {
    return userRole === ROLES.TEACHER;
}

export function isStudent(userRole: string | undefined): boolean {
    return userRole === ROLES.STUDENT;
}

export function isParent(userRole: string | undefined): boolean {
    return userRole === ROLES.PARENT;
}

export function isTransport(userRole: string | undefined): boolean {
    return userRole === ROLES.TRANSPORT;
}
