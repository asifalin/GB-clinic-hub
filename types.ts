
export enum UserRole {
  PATIENT = 'PATIENT',
  CLINIC_ADMIN = 'CLINIC_ADMIN',
  DOCTOR = 'DOCTOR',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum TokenStatus {
  WAITING = 'WAITING',
  CALLING = 'CALLING',
  COMPLETED = 'COMPLETED',
  SKIPPED = 'SKIPPED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clinicId?: string; // Only for Clinic Admin and Doctor
  doctorId?: string; // Only for Doctor
}

export interface Doctor {
  id: string;
  clinicId: string;
  name: string;
  specialization: string;
  experience: number;
  fee: number;
  availableToday: boolean;
  photo: string;
  currentToken: number;
  lastToken: number;
}

export interface Clinic {
  id: string;
  name: string;
  city: string;
  address: string;
  timing: string;
  logo: string;
  isOpen: boolean;
}

export interface TokenRecord {
  id: string;
  tokenNumber: number;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  clinicId: string;
  status: TokenStatus;
  timestamp: number;
  paidAdvance: number;
}

export interface DashboardStats {
  todayPatients: number;
  activeDoctors: number;
  revenue: number;
  totalTokens: number;
}
