
import { Clinic, Doctor, UserRole, User } from './types';

export const MOCK_CLINICS: Clinic[] = [
  {
    id: 'c1',
    name: 'Mid city Hospital & Clinics',
    city: 'Gilgit',
    address: 'Khomar chock Near The smart school jutail gilgit',
    timing: '09:00 AM - 09:00 PM',
    logo: 'https://picsum.photos/seed/shifa/400/300',
    isOpen: true
  },
  {
    id: 'c2',
    name: 'Al Hussaini Health Care Center GB',
    city: 'Gilgit',
    address: 'khazan rode Near PWD office gilgit',
    timing: '10:00 AM - 08:00 PM',
    logo: 'https://picsum.photos/seed/lahore/400/300',
    isOpen: true
  },
  {
    id: 'c3',
    name: 'Wellness Clinic Gilgit',
    city: 'Gilgit',
    address: 'captain zameer Abbas chock Near Jamat khana bazar gilgit',
    timing: '08:00 AM - 10:00 PM',
    logo: 'https://picsum.photos/seed/wellness/400/300',
    isOpen: false
  }
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    clinicId: 'c1',
    name: 'Dr. Sarah Wilson',
    specialization: 'Cardiologist',
    experience: 12,
    fee: 1500,
    availableToday: true,
    photo: 'https://i.pravatar.cc/150?u=sarah',
    currentToken: 5,
    lastToken: 12
  },
  {
    id: 'd2',
    clinicId: 'c1',
    name: 'Dr. James Smith',
    specialization: 'Dermatologist',
    experience: 8,
    fee: 1200,
    availableToday: true,
    photo: 'https://i.pravatar.cc/150?u=james',
    currentToken: 2,
    lastToken: 8
  },
  {
    id: 'd3',
    clinicId: 'c2',
    name: 'Dr. Elena Gilbert',
    specialization: 'Pediatrician',
    experience: 10,
    fee: 1000,
    availableToday: true,
    photo: 'https://i.pravatar.cc/150?u=elena',
    currentToken: 10,
    lastToken: 15
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Admin One', email: 'admin@shifa.pk', role: UserRole.CLINIC_ADMIN, clinicId: 'c1' },
  { id: 'u2', name: 'Dr. Sarah Wilson', email: 'sarah@shifa.pk', role: UserRole.DOCTOR, clinicId: 'c1', doctorId: 'd1' },
  { id: 'u3', name: 'Super Admin', email: 'super@medtoken.pk', role: UserRole.SUPER_ADMIN }
];
