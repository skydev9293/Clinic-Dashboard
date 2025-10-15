// Extended types for complex dashboard

export interface Staff {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Technician' | 'Administrator' | 'Specialist';
  department: string;
  specialty?: string;
  experience: number;
  shift: 'Morning' | 'Evening' | 'Night';
  status: 'Active' | 'On Leave' | 'Off Duty';
  patientsHandled: number;
  rating: number;
}

export interface Equipment {
  id: string;
  name: string;
  department: string;
  type: 'Medical' | 'Surgical' | 'Diagnostic' | 'Monitoring';
  status: 'Available' | 'In Use' | 'Maintenance' | 'Out of Service';
  lastMaintenance: string;
  utilizationRate: number;
}

export interface Surgery {
  id: string;
  patientId: string;
  patientName: string;
  surgeonName: string;
  type: string;
  date: string;
  duration: number;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  outcome: 'Success' | 'Complications' | 'Pending' | 'Failed';
  cost: number;
}

export interface LabTest {
  id: string;
  patientId: string;
  testType: string;
  department: string;
  orderedDate: string;
  completedDate?: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  priority: 'Routine' | 'Urgent' | 'Critical';
  cost: number;
}

export interface Bed {
  id: string;
  ward: string;
  floor: number;
  type: 'ICU' | 'General' | 'Private' | 'Emergency';
  status: 'Occupied' | 'Available' | 'Cleaning' | 'Maintenance';
  patientId?: string;
  admissionDate?: string;
}

export interface Medication {
  id: string;
  name: string;
  category: string;
  stock: number;
  reorderLevel: number;
  cost: number;
  expiryDate: string;
  supplier: string;
}

export interface Insurance {
  patientId: string;
  provider: string;
  policyNumber: string;
  coverageAmount: number;
  claimStatus: 'Approved' | 'Pending' | 'Rejected';
  deductible: number;
}

export interface EmergencyCase {
  id: string;
  patientId: string;
  severity: 'Critical' | 'Urgent' | 'Semi-Urgent' | 'Non-Urgent';
  triageTime: string;
  admissionTime: string;
  treatmentTime?: string;
  dischargeTime?: string;
  outcome: 'Admitted' | 'Discharged' | 'Transferred' | 'Deceased' | 'In Treatment';
}

export interface Ward {
  id: string;
  name: string;
  floor: number;
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  nurseToPatientRatio: number;
  department: string;
}

export interface Diagnosis {
  id: string;
  patientId: string;
  condition: string;
  icd10Code: string;
  diagnosisDate: string;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Critical';
  doctorId: string;
  department: string;
}

export interface Billing {
  id: string;
  patientId: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  insuranceCovered: number;
  billDate: string;
  dueDate: string;
  status: 'Paid' | 'Partially Paid' | 'Pending' | 'Overdue';
  paymentMethod?: 'Cash' | 'Card' | 'Insurance' | 'Online';
}

export interface PatientVitals {
  patientId: string;
  timestamp: string;
  heartRate: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
}

export interface DoctorPerformance {
  doctorId: string;
  doctorName: string;
  department: string;
  patientsServed: number;
  surgeriesPerformed: number;
  consultations: number;
  averageRating: number;
  successRate: number;
  avgTreatmentTime: number;
}

export interface HourlyStats {
  hour: number;
  date: string;
  admissions: number;
  discharges: number;
  emergencies: number;
  appointments: number;
  waitTime: number;
}

export interface DiseaseStats {
  disease: string;
  icd10Code: string;
  totalCases: number;
  activeCases: number;
  recoveredCases: number;
  mortalityRate: number;
  avgTreatmentDuration: number;
  avgCost: number;
}

export interface ResourceUtilization {
  date: string;
  department: string;
  bedUtilization: number;
  staffUtilization: number;
  equipmentUtilization: number;
  operatingRoomUtilization: number;
  revenue: number;
  cost: number;
}
