export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  diagnosis: string;
  admissionDate: string;
  status: 'Active' | 'Discharged' | 'Critical';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-Show';
  type: 'Consultation' | 'Follow-up' | 'Emergency' | 'Routine';
}

export interface Revenue {
  date: string;
  amount: number;
  department: string;
  category: 'Consultation' | 'Surgery' | 'Laboratory' | 'Pharmacy' | 'Imaging';
}

export interface DepartmentStats {
  department: string;
  patients: number;
  revenue: number;
  appointments: number;
  satisfaction: number;
  occupancy: number;
}

export interface DailyStats {
  date: string;
  patients: number;
  appointments: number;
  revenue: number;
}

export interface AgeDistribution {
  ageGroup: string;
  count: number;
  percentage: number;
}

export interface DashboardMetrics {
  totalPatients: number;
  activePatients: number;
  criticalPatients: number;
  todayAppointments: number;
  monthlyRevenue: number;
  occupancyRate: number;
  patientSatisfaction: number;
  averageWaitTime: number;
}
