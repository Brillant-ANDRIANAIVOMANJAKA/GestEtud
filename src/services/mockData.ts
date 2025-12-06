import { Student, Faculty, User } from '../types';

// donnees faculte ato tay ty
export const mockFaculties: Faculty[] = [{
  id: '1',
  name: 'Sciences',
  code: 'SCI',
  description: 'Faculté des Sciences'
}, {
  id: '2',
  name: 'Lettres',
  code: 'LET',
  description: 'Faculté des Lettres'
}, {
  id: '3',
  name: 'Droit',
  code: 'DRT',
  description: 'Faculté de Droit'
}, {
  id: '4',
  name: 'Médecine',
  code: 'MED',
  description: 'Faculté de Médecine'
}, {
  id: '5',
  name: 'Ingénierie',
  code: 'ING',
  description: "Faculté d'Ingénierie"
}];

// donnees etudiants ato tay ty
export const mockStudents: Student[] = [{
  id: '1',
  matricule: '20230001',
  cin: '12345678',
  firstName: 'Mohamed',
  lastName: 'Ben Ali',
  dateOfBirth: '1998-05-15',
  placeOfBirth: 'Tunis',
  gender: 'M',
  address: '123 Rue de la Liberté, Tunis',
  phone: '98765432',
  email: 'mohamed.benali@example.com',
  facultyId: '1',
  facultyName: 'Sciences',
  level: 'L3',
  academicYear: '2023-2024',
  scholarshipStatus: 'boursier',
  registrationDate: '2023-09-15',
  photo: 'https://ui-avatars.com/api/?name=Mohamed+Ben+Ali&background=1E4D8A&color=fff'
}, {
  id: '2',
  matricule: '20230002',
  cin: '87654321',
  firstName: 'Amina',
  lastName: 'Trabelsi',
  dateOfBirth: '1999-03-22',
  placeOfBirth: 'Sfax',
  gender: 'F',
  address: '45 Avenue Habib Bourguiba, Sfax',
  phone: '55443322',
  email: 'amina.trabelsi@example.com',
  facultyId: '2',
  facultyName: 'Lettres',
  level: 'M1',
  academicYear: '2023-2024',
  scholarshipStatus: 'non-boursier',
  registrationDate: '2023-09-14',
  photo: 'https://ui-avatars.com/api/?name=Amina+Trabelsi&background=1FA783&color=fff'
}, {
  id: '3',
  matricule: '20230003',
  cin: '11223344',
  firstName: 'Ahmed',
  lastName: 'Karoui',
  dateOfBirth: '2000-11-05',
  placeOfBirth: 'Sousse',
  gender: 'M',
  address: '78 Rue de Marseille, Sousse',
  phone: '99887766',
  email: 'ahmed.karoui@example.com',
  facultyId: '3',
  facultyName: 'Droit',
  level: 'L2',
  academicYear: '2023-2024',
  scholarshipStatus: 'boursier',
  registrationDate: '2023-09-13',
  photo: 'https://ui-avatars.com/api/?name=Ahmed+Karoui&background=1E4D8A&color=fff'
}, {
  id: '4',
  matricule: '20230004',
  cin: '55667788',
  firstName: 'Fatma',
  lastName: 'Mansour',
  dateOfBirth: '1997-08-18',
  placeOfBirth: 'Bizerte',
  gender: 'F',
  address: '34 Avenue de Paris, Bizerte',
  phone: '22113344',
  email: 'fatma.mansour@example.com',
  facultyId: '4',
  facultyName: 'Médecine',
  level: 'M2',
  academicYear: '2023-2024',
  scholarshipStatus: 'boursier',
  registrationDate: '2023-09-12',
  photo: 'https://ui-avatars.com/api/?name=Fatma+Mansour&background=1FA783&color=fff'
}, {
  id: '5',
  matricule: '20230005',
  cin: '99887766',
  firstName: 'Youssef',
  lastName: 'Gharbi',
  dateOfBirth: '1999-07-30',
  placeOfBirth: 'Monastir',
  gender: 'M',
  address: '56 Rue de la République, Monastir',
  phone: '77665544',
  email: 'youssef.gharbi@example.com',
  facultyId: '5',
  facultyName: 'Ingénierie',
  level: 'L3',
  academicYear: '2023-2024',
  scholarshipStatus: 'non-boursier',
  registrationDate: '2023-09-11',
  photo: 'https://ui-avatars.com/api/?name=Youssef+Gharbi&background=1E4D8A&color=fff'
}, {
  id: '6',
  matricule: '20230006',
  cin: '33445566',
  firstName: 'Salma',
  lastName: 'Bouaziz',
  dateOfBirth: '1998-12-10',
  placeOfBirth: 'Nabeul',
  gender: 'F',
  address: '89 Avenue de la Liberté, Nabeul',
  phone: '44332211',
  email: 'salma.bouaziz@example.com',
  facultyId: '1',
  facultyName: 'Sciences',
  level: 'M1',
  academicYear: '2023-2024',
  scholarshipStatus: 'boursier',
  registrationDate: '2023-09-10',
  photo: 'https://ui-avatars.com/api/?name=Salma+Bouaziz&background=1FA783&color=fff'
}];

// donnees users ato tay ty
export const mockFacultyUsers: User[] = [{
  id: 'user1',
  username: 'admin',
  fullName: 'Administrator',
  email: 'admin@university.edu',
  role: 'admin',
  avatar: 'https://ui-avatars.com/api/?name=Administrator&background=1E4D8A&color=fff'
}, {
  id: 'user2',
  username: 'faculty1',
  fullName: 'Dr. Hassan Mansour',
  email: 'hassan.mansour@university.edu',
  role: 'faculty',
  facultyId: '1',
  avatar: 'https://ui-avatars.com/api/?name=Hassan+Mansour&background=1FA783&color=fff'
}, {
  id: 'user3',
  username: 'faculty2',
  fullName: 'Dr. Leila Ben Salem',
  email: 'leila.bensalem@university.edu',
  role: 'faculty',
  facultyId: '2',
  avatar: 'https://ui-avatars.com/api/?name=Leila+Ben+Salem&background=1FA783&color=fff'
}];