// User types
export type UserRole = 'admin' | 'faculty';
export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
  facultyId?: string;
  avatar?: string;
}
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
// Faculty types
export interface Faculty {
  id: string;
  name: string;
  code: string;
  description?: string;
}
// Student types
export type ScholarshipStatus = 'boursier' | 'non-boursier';
export type StudentLevel = 'L1' | 'L2' | 'L3' | 'M1' | 'M2' | 'D';
export interface Student {
  id: string;
  matricule: string;
  cin: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  placeOfBirth: string;
  gender: 'M' | 'F';
  address: string;
  phone: string;
  email: string;
  facultyId: string;
  facultyName?: string;
  level: StudentLevel;
  academicYear: string;
  scholarshipStatus: ScholarshipStatus;
  registrationDate: string;
  photo?: string;
}
// Dashboard types
export interface DashboardStats {
  totalStudents: number;
  scholarshipStudents: number;
  nonScholarshipStudents: number;
  recentRegistrations: Student[];
  studentsByFaculty: {
    name: string;
    count: number;
  }[];
  studentsByLevel: {
    level: StudentLevel;
    count: number;
  }[];
  registrationsByMonth: {
    month: string;
    count: number;
  }[];
}
// Import Excel types
export interface ExcelImportColumn {
  header: string;
  field: string;
  required: boolean;
  mapped: boolean;
  mappedTo?: string;
}
export interface ExcelImportError {
  row: number;
  column: string;
  message: string;
}
// Certificate types
export interface Certificate {
  id: string;
  studentId: string;
  type: string;
  issueDate: string;
  expiryDate?: string;
  qrCode: string;
  downloadUrl: string;
}