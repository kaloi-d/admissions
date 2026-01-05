export enum EnrollmentStatus {
  ENROLLED = 'enrolled',
  DROPPED = 'dropped',
  GRADUATED = 'graduated',
  ON_LEAVE = 'on_leave',
  PENDING = 'pending',
}

export type Permission = 'view_class_lists' | 'edit_class_lists' | 'manage_users' | 'view_reports';

export type UserRole = 'admin' | 'teacher' | 'admissions_officer';

export const rolePermissions: Record<UserRole, Permission[]> = {
  admin: ['view_class_lists', 'edit_class_lists', 'manage_users', 'view_reports'],
  teacher: ['view_class_lists', 'edit_class_lists', 'view_reports'],
  admissions_officer: ['view_class_lists', 'view_reports'],
};

export interface Student {
  id: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  // Add other fields as needed
}

export interface Intake {
  id: string;
  year: number;
  name: string; // e.g., "Fall 2024", "Spring 2025"
  startDate: string; // ISO date string
  endDate?: string; // Optional end date
}

export interface StudentEnrollment {
  studentId: string;
  enrollmentDate: string; // ISO date string
  status: EnrollmentStatus;
  notes?: string;
}

export interface ClassList {
  id: string;
  name: string;
  intakeId: string;
  studentEnrollments: StudentEnrollment[];
  capacity?: number;
  schedule?: string; // e.g., "Mon-Wed-Fri 9-11 AM"
  // Add other class details as needed
}

export interface IntakeWithClasses {
  intake: Intake;
  classes: ClassList[];
}