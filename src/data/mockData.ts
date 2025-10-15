import {
  Patient,
  Appointment,
  Revenue,
  DepartmentStats,
  DailyStats,
  AgeDistribution,
  DashboardMetrics,
} from '@/types';
import { randomInt, randomElement } from '@/utils/seededRandom';

// Helper function to generate dates
const generateDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// Mock Patients Data
export const mockPatients: Patient[] = [
  {
    id: 'P001',
    name: 'John Smith',
    age: 45,
    gender: 'Male',
    diagnosis: 'Hypertension',
    admissionDate: generateDate(5),
    status: 'Active',
  },
  {
    id: 'P002',
    name: 'Sarah Johnson',
    age: 32,
    gender: 'Female',
    diagnosis: 'Diabetes Type 2',
    admissionDate: generateDate(3),
    status: 'Active',
  },
  {
    id: 'P003',
    name: 'Michael Brown',
    age: 67,
    gender: 'Male',
    diagnosis: 'Cardiac Arrhythmia',
    admissionDate: generateDate(1),
    status: 'Critical',
  },
  {
    id: 'P004',
    name: 'Emily Davis',
    age: 28,
    gender: 'Female',
    diagnosis: 'Appendicitis',
    admissionDate: generateDate(2),
    status: 'Active',
  },
  {
    id: 'P005',
    name: 'Robert Wilson',
    age: 55,
    gender: 'Male',
    diagnosis: 'Pneumonia',
    admissionDate: generateDate(7),
    status: 'Discharged',
  },
  {
    id: 'P006',
    name: 'Jennifer Martinez',
    age: 41,
    gender: 'Female',
    diagnosis: 'Migraine',
    admissionDate: generateDate(4),
    status: 'Active',
  },
  {
    id: 'P007',
    name: 'David Anderson',
    age: 73,
    gender: 'Male',
    diagnosis: 'Stroke',
    admissionDate: generateDate(0),
    status: 'Critical',
  },
  {
    id: 'P008',
    name: 'Lisa Taylor',
    age: 35,
    gender: 'Female',
    diagnosis: 'Fracture - Left Arm',
    admissionDate: generateDate(6),
    status: 'Discharged',
  },
  {
    id: 'P009',
    name: 'James Thomas',
    age: 52,
    gender: 'Male',
    diagnosis: 'Kidney Stones',
    admissionDate: generateDate(3),
    status: 'Active',
  },
  {
    id: 'P010',
    name: 'Patricia White',
    age: 29,
    gender: 'Female',
    diagnosis: 'Asthma',
    admissionDate: generateDate(2),
    status: 'Active',
  },
];

// Mock Appointments Data
export const mockAppointments: Appointment[] = [
  {
    id: 'A001',
    patientId: 'P001',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Williams',
    department: 'Cardiology',
    date: generateDate(0),
    time: '09:00',
    status: 'Scheduled',
    type: 'Follow-up',
  },
  {
    id: 'A002',
    patientId: 'P002',
    patientName: 'Sarah Johnson',
    doctorName: 'Dr. Michael Chen',
    department: 'Endocrinology',
    date: generateDate(0),
    time: '10:30',
    status: 'Scheduled',
    type: 'Routine',
  },
  {
    id: 'A003',
    patientId: 'P003',
    patientName: 'Michael Brown',
    doctorName: 'Dr. Sarah Williams',
    department: 'Cardiology',
    date: generateDate(0),
    time: '11:00',
    status: 'Scheduled',
    type: 'Emergency',
  },
  {
    id: 'A004',
    patientId: 'P004',
    patientName: 'Emily Davis',
    doctorName: 'Dr. Robert Lee',
    department: 'General Surgery',
    date: generateDate(0),
    time: '14:00',
    status: 'Completed',
    type: 'Consultation',
  },
  {
    id: 'A005',
    patientId: 'P006',
    patientName: 'Jennifer Martinez',
    doctorName: 'Dr. Amanda Garcia',
    department: 'Neurology',
    date: generateDate(0),
    time: '15:30',
    status: 'Scheduled',
    type: 'Consultation',
  },
  {
    id: 'A006',
    patientId: 'P009',
    patientName: 'James Thomas',
    doctorName: 'Dr. David Kumar',
    department: 'Urology',
    date: generateDate(1),
    time: '09:30',
    status: 'Scheduled',
    type: 'Follow-up',
  },
  {
    id: 'A007',
    patientId: 'P010',
    patientName: 'Patricia White',
    doctorName: 'Dr. Emily Johnson',
    department: 'Pulmonology',
    date: generateDate(1),
    time: '11:00',
    status: 'Scheduled',
    type: 'Routine',
  },
  {
    id: 'A008',
    patientId: 'P001',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Williams',
    department: 'Cardiology',
    date: generateDate(-1),
    time: '10:00',
    status: 'Completed',
    type: 'Consultation',
  },
];

// Mock Revenue Data (30 days)
export const mockRevenue: Revenue[] = Array.from({ length: 30 }, (_, i) => {
  const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Surgery'];
  const categories: Revenue['category'][] = ['Consultation', 'Surgery', 'Laboratory', 'Pharmacy', 'Imaging'];

  return {
    date: generateDate(29 - i),
    amount: randomInt(10000, 60000),
    department: randomElement(departments),
    category: randomElement(categories),
  };
});

// Mock Department Statistics
export const mockDepartmentStats: DepartmentStats[] = [
  {
    department: 'Cardiology',
    patients: 145,
    revenue: 285000,
    appointments: 89,
    satisfaction: 4.7,
    occupancy: 82,
  },
  {
    department: 'Neurology',
    patients: 98,
    revenue: 198000,
    appointments: 65,
    satisfaction: 4.5,
    occupancy: 75,
  },
  {
    department: 'Orthopedics',
    patients: 132,
    revenue: 312000,
    appointments: 102,
    satisfaction: 4.8,
    occupancy: 88,
  },
  {
    department: 'Pediatrics',
    patients: 203,
    revenue: 156000,
    appointments: 178,
    satisfaction: 4.9,
    occupancy: 70,
  },
  {
    department: 'General Surgery',
    patients: 87,
    revenue: 425000,
    appointments: 56,
    satisfaction: 4.6,
    occupancy: 92,
  },
  {
    department: 'Pulmonology',
    patients: 76,
    revenue: 145000,
    appointments: 48,
    satisfaction: 4.4,
    occupancy: 65,
  },
];

// Mock Daily Statistics (30 days)
export const mockDailyStats: DailyStats[] = Array.from({ length: 30 }, (_, i) => ({
  date: generateDate(29 - i),
  patients: randomInt(30, 80),
  appointments: randomInt(20, 60),
  revenue: randomInt(40000, 120000),
}));

// Mock Age Distribution
export const mockAgeDistribution: AgeDistribution[] = [
  { ageGroup: '0-18', count: 145, percentage: 18.1 },
  { ageGroup: '19-30', count: 198, percentage: 24.8 },
  { ageGroup: '31-45', count: 223, percentage: 27.9 },
  { ageGroup: '46-60', count: 156, percentage: 19.5 },
  { ageGroup: '61+', count: 78, percentage: 9.7 },
];

// Mock Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
  totalPatients: 800,
  activePatients: mockPatients.filter(p => p.status === 'Active').length,
  criticalPatients: mockPatients.filter(p => p.status === 'Critical').length,
  todayAppointments: mockAppointments.filter(a => a.date === generateDate(0)).length,
  monthlyRevenue: mockRevenue.reduce((sum, r) => sum + r.amount, 0),
  occupancyRate: 78.5,
  patientSatisfaction: 4.7,
  averageWaitTime: 23,
};
