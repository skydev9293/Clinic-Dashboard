import {
  Staff,
  Equipment,
  Surgery,
  LabTest,
  Bed,
  Medication,
  Insurance,
  EmergencyCase,
  Ward,
  Diagnosis,
  Billing,
  PatientVitals,
  DoctorPerformance,
  HourlyStats,
  DiseaseStats,
  ResourceUtilization,
} from '@/types/extended';
import { Patient, Appointment } from '@/types';
import { randomInt, randomFloat, randomElement } from '@/utils/seededRandom';

// Helper functions
const generateDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

const generateDateTime = (daysAgo: number, hour: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

// Constants
const FIRST_NAMES = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Christopher', 'Karen', 'Daniel', 'Nancy', 'Matthew', 'Lisa',
  'Anthony', 'Betty', 'Mark', 'Margaret', 'Donald', 'Sandra', 'Steven', 'Ashley',
  'Paul', 'Kimberly', 'Andrew', 'Emily', 'Joshua', 'Donna', 'Kenneth', 'Michelle'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young',
  'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green'
];

const DEPARTMENTS = [
  'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Surgery',
  'Emergency Medicine', 'Internal Medicine', 'Radiology', 'Oncology', 'Psychiatry',
  'Dermatology', 'Ophthalmology', 'ENT', 'Urology', 'Pulmonology', 'Gastroenterology',
  'Nephrology', 'Endocrinology', 'Rheumatology', 'Hematology'
];

const DIAGNOSES = [
  'Hypertension', 'Diabetes Type 2', 'Cardiac Arrhythmia', 'Pneumonia', 'Asthma',
  'Fracture', 'Migraine', 'Kidney Stones', 'Appendicitis', 'Stroke', 'COPD',
  'Arthritis', 'Cancer', 'Depression', 'Anxiety', 'COVID-19', 'Influenza',
  'Gastritis', 'Hernia', 'Cholecystitis', 'Pancreatitis', 'Sepsis', 'DVT',
  'Pulmonary Embolism', 'Heart Failure', 'Myocardial Infarction', 'Atrial Fibrillation'
];

const SURGERY_TYPES = [
  'Appendectomy', 'Cholecystectomy', 'Hernia Repair', 'Knee Replacement',
  'Hip Replacement', 'Cardiac Bypass', 'Angioplasty', 'Mastectomy',
  'Hysterectomy', 'Caesarean Section', 'Spinal Fusion', 'Cataract Surgery',
  'Tonsillectomy', 'Arthroscopy', 'Coronary Stenting', 'Lobectomy'
];

const LAB_TESTS = [
  'Complete Blood Count', 'Lipid Panel', 'Metabolic Panel', 'Urinalysis',
  'Thyroid Function Test', 'Liver Function Test', 'Blood Glucose', 'HbA1c',
  'ECG', 'X-Ray', 'CT Scan', 'MRI', 'Ultrasound', 'Echocardiogram',
  'Stress Test', 'Biopsy', 'Culture Test', 'Allergy Test'
];

const MEDICATIONS = [
  'Amoxicillin', 'Lisinopril', 'Metformin', 'Amlodipine', 'Omeprazole',
  'Simvastatin', 'Levothyroxine', 'Azithromycin', 'Metoprolol', 'Albuterol',
  'Hydrochlorothiazide', 'Losartan', 'Gabapentin', 'Prednisone', 'Tramadol',
  'Ibuprofen', 'Acetaminophen', 'Warfarin', 'Insulin', 'Aspirin'
];

// Generate 1000 patients
export const largePatientsDataset: Patient[] = Array.from({ length: 1000 }, (_, i) => ({
  id: `P${String(i + 1).padStart(4, '0')}`,
  name: `${randomElement(FIRST_NAMES)} ${randomElement(LAST_NAMES)}`,
  age: randomInt(1, 95),
  gender: randomElement(['Male', 'Female', 'Other']) as 'Male' | 'Female' | 'Other',
  diagnosis: randomElement(DIAGNOSES),
  admissionDate: generateDate(randomInt(0, 90)),
  status: randomElement(['Active', 'Discharged', 'Critical']) as 'Active' | 'Discharged' | 'Critical',
}));

// Generate 2000 appointments
export const largeAppointmentsDataset: Appointment[] = Array.from({ length: 2000 }, (_, i) => {
  const patient = randomElement(largePatientsDataset);
  return {
    id: `A${String(i + 1).padStart(5, '0')}`,
    patientId: patient.id,
    patientName: patient.name,
    doctorName: `Dr. ${randomElement(FIRST_NAMES)} ${randomElement(LAST_NAMES)}`,
    department: randomElement(DEPARTMENTS),
    date: generateDate(randomInt(-7, 30)),
    time: `${String(randomInt(8, 17)).padStart(2, '0')}:${randomElement(['00', '30'])}`,
    status: randomElement(['Scheduled', 'Completed', 'Cancelled', 'No-Show']) as any,
    type: randomElement(['Consultation', 'Follow-up', 'Emergency', 'Routine']) as any,
  };
});

// Generate 500 staff members
export const staffDataset: Staff[] = Array.from({ length: 500 }, (_, i) => ({
  id: `S${String(i + 1).padStart(4, '0')}`,
  name: `${randomElement(FIRST_NAMES)} ${randomElement(LAST_NAMES)}`,
  role: randomElement(['Doctor', 'Nurse', 'Technician', 'Administrator', 'Specialist']) as any,
  department: randomElement(DEPARTMENTS),
  specialty: i % 3 === 0 ? randomElement(['Cardiothoracic', 'Neurosurgery', 'Interventional']) : undefined,
  experience: randomInt(1, 30),
  shift: randomElement(['Morning', 'Evening', 'Night']) as any,
  status: randomElement(['Active', 'On Leave', 'Off Duty']) as any,
  patientsHandled: randomInt(5, 50),
  rating: randomFloat(3.5, 5.0),
}));

// Generate 300 equipment items
export const equipmentDataset: Equipment[] = Array.from({ length: 300 }, (_, i) => ({
  id: `EQ${String(i + 1).padStart(4, '0')}`,
  name: randomElement(['MRI Scanner', 'CT Scanner', 'X-Ray Machine', 'Ventilator', 'ECG Monitor', 'Ultrasound', 'Defibrillator', 'Infusion Pump']),
  department: randomElement(DEPARTMENTS),
  type: randomElement(['Medical', 'Surgical', 'Diagnostic', 'Monitoring']) as any,
  status: randomElement(['Available', 'In Use', 'Maintenance', 'Out of Service']) as any,
  lastMaintenance: generateDate(randomInt(0, 180)),
  utilizationRate: randomFloat(40, 95),
}));

// Generate 800 surgeries
export const surgeriesDataset: Surgery[] = Array.from({ length: 800 }, (_, i) => {
  const patient = randomElement(largePatientsDataset);
  return {
    id: `SG${String(i + 1).padStart(4, '0')}`,
    patientId: patient.id,
    patientName: patient.name,
    surgeonName: `Dr. ${randomElement(FIRST_NAMES)} ${randomElement(LAST_NAMES)}`,
    type: randomElement(SURGERY_TYPES),
    date: generateDate(randomInt(-30, 60)),
    duration: randomInt(60, 480),
    status: randomElement(['Scheduled', 'In Progress', 'Completed', 'Cancelled']) as any,
    outcome: randomElement(['Success', 'Complications', 'Pending', 'Failed']) as any,
    cost: randomInt(5000, 150000),
  };
});

// Generate 3000 lab tests
export const labTestsDataset: LabTest[] = Array.from({ length: 3000 }, (_, i) => ({
  id: `LT${String(i + 1).padStart(5, '0')}`,
  patientId: randomElement(largePatientsDataset).id,
  testType: randomElement(LAB_TESTS),
  department: randomElement(['Laboratory', 'Radiology', 'Pathology']),
  orderedDate: generateDate(randomInt(0, 30)),
  completedDate: i % 4 !== 0 ? generateDate(randomInt(0, 25)) : undefined,
  status: randomElement(['Pending', 'In Progress', 'Completed', 'Cancelled']) as any,
  priority: randomElement(['Routine', 'Urgent', 'Critical']) as any,
  cost: randomInt(50, 2000),
}));

// Generate 400 beds
export const bedsDataset: Bed[] = Array.from({ length: 400 }, (_, i) => {
  const isOccupied = i < 280;
  return {
    id: `B${String(i + 1).padStart(4, '0')}`,
    ward: randomElement(['North', 'South', 'East', 'West']) + ' Ward',
    floor: randomInt(1, 8),
    type: randomElement(['ICU', 'General', 'Private', 'Emergency']) as any,
    status: isOccupied ? 'Occupied' : randomElement(['Available', 'Cleaning', 'Maintenance']) as any,
    patientId: isOccupied ? randomElement(largePatientsDataset.filter(p => p.status === 'Active')).id : undefined,
    admissionDate: isOccupied ? generateDate(randomInt(1, 14)) : undefined,
  };
});

// Generate 200 medications
export const medicationsDataset: Medication[] = Array.from({ length: 200 }, (_, i) => ({
  id: `M${String(i + 1).padStart(4, '0')}`,
  name: randomElement(MEDICATIONS),
  category: randomElement(['Antibiotic', 'Cardiovascular', 'Diabetes', 'Pain Relief', 'Anti-inflammatory']),
  stock: randomInt(50, 5000),
  reorderLevel: randomInt(100, 500),
  cost: randomFloat(5, 500),
  expiryDate: generateDate(-randomInt(-180, 730)),
  supplier: randomElement(['PharmaCo', 'MedSupply', 'HealthDist', 'MediCore', 'DrugSource']),
}));

// Generate 600 emergency cases
export const emergencyCasesDataset: EmergencyCase[] = Array.from({ length: 600 }, (_, i) => ({
  id: `ER${String(i + 1).padStart(4, '0')}`,
  patientId: randomElement(largePatientsDataset).id,
  severity: randomElement(['Critical', 'Urgent', 'Semi-Urgent', 'Non-Urgent']) as any,
  triageTime: generateDateTime(randomInt(0, 30), randomInt(0, 23)),
  admissionTime: generateDateTime(randomInt(0, 30), randomInt(0, 23)),
  treatmentTime: i % 5 !== 0 ? generateDateTime(randomInt(0, 29), randomInt(0, 23)) : undefined,
  dischargeTime: i % 3 !== 0 ? generateDateTime(randomInt(0, 28), randomInt(0, 23)) : undefined,
  outcome: randomElement(['Admitted', 'Discharged', 'Transferred', 'Deceased', 'In Treatment']) as any,
}));

// Generate 40 wards
export const wardsDataset: Ward[] = Array.from({ length: 40 }, (_, i) => {
  const totalBeds = randomInt(15, 50);
  const occupiedBeds = randomInt(5, totalBeds);
  return {
    id: `W${String(i + 1).padStart(3, '0')}`,
    name: `${randomElement(['North', 'South', 'East', 'West', 'Central'])} ${randomElement(['A', 'B', 'C', 'D'])}`,
    floor: randomInt(1, 8),
    totalBeds,
    occupiedBeds,
    availableBeds: totalBeds - occupiedBeds,
    nurseToPatientRatio: randomFloat(1, 8),
    department: randomElement(DEPARTMENTS),
  };
});

// Generate 1500 diagnoses
export const diagnosesDataset: Diagnosis[] = Array.from({ length: 1500 }, (_, i) => ({
  id: `DG${String(i + 1).padStart(5, '0')}`,
  patientId: randomElement(largePatientsDataset).id,
  condition: randomElement(DIAGNOSES),
  icd10Code: `${randomElement(['I', 'J', 'K', 'M', 'N'])}${randomInt(10, 99)}.${randomInt(0, 9)}`,
  diagnosisDate: generateDate(randomInt(0, 365)),
  severity: randomElement(['Mild', 'Moderate', 'Severe', 'Critical']) as any,
  doctorId: randomElement(staffDataset.filter(s => s.role === 'Doctor')).id,
  department: randomElement(DEPARTMENTS),
}));

// Generate 1200 billing records
export const billingsDataset: Billing[] = Array.from({ length: 1200 }, (_, i) => {
  const totalAmount = randomInt(1000, 100000);
  const insuranceCovered = totalAmount * randomFloat(0.3, 0.8);
  const paidAmount = randomFloat(0, totalAmount - insuranceCovered);
  return {
    id: `BL${String(i + 1).padStart(5, '0')}`,
    patientId: randomElement(largePatientsDataset).id,
    totalAmount,
    paidAmount,
    pendingAmount: totalAmount - paidAmount - insuranceCovered,
    insuranceCovered,
    billDate: generateDate(randomInt(0, 60)),
    dueDate: generateDate(-randomInt(0, 30)),
    status: randomElement(['Paid', 'Partially Paid', 'Pending', 'Overdue']) as any,
    paymentMethod: randomElement(['Cash', 'Card', 'Insurance', 'Online']) as any,
  };
});

// Generate 5000 patient vitals (multiple per patient)
export const patientVitalsDataset: PatientVitals[] = Array.from({ length: 5000 }, () => ({
  patientId: randomElement(largePatientsDataset.filter(p => p.status === 'Active' || p.status === 'Critical')).id,
  timestamp: generateDateTime(randomInt(0, 7), randomInt(0, 23)),
  heartRate: randomInt(60, 120),
  bloodPressureSystolic: randomInt(100, 180),
  bloodPressureDiastolic: randomInt(60, 110),
  temperature: randomFloat(36.0, 39.5),
  oxygenSaturation: randomInt(85, 100),
  respiratoryRate: randomInt(12, 28),
}));

// Generate doctor performance data
export const doctorPerformanceDataset: DoctorPerformance[] = staffDataset
  .filter(s => s.role === 'Doctor' || s.role === 'Specialist')
  .map(doctor => ({
    doctorId: doctor.id,
    doctorName: doctor.name,
    department: doctor.department,
    patientsServed: randomInt(50, 500),
    surgeriesPerformed: randomInt(10, 200),
    consultations: randomInt(100, 1000),
    averageRating: randomFloat(3.5, 5.0),
    successRate: randomFloat(85, 99),
    avgTreatmentTime: randomInt(15, 60),
  }));

// Generate hourly statistics for last 7 days
export const hourlyStatsDataset: HourlyStats[] = Array.from({ length: 7 * 24 }, (_, i) => {
  const dayAgo = Math.floor(i / 24);
  const hour = i % 24;
  return {
    hour,
    date: generateDate(6 - dayAgo),
    admissions: randomInt(0, 15),
    discharges: randomInt(0, 12),
    emergencies: randomInt(0, 8),
    appointments: randomInt(5, 40),
    waitTime: randomInt(5, 120),
  };
});

// Generate disease statistics
export const diseaseStatsDataset: DiseaseStats[] = DIAGNOSES.map(disease => ({
  disease,
  icd10Code: `${randomElement(['I', 'J', 'K', 'M', 'N'])}${randomInt(10, 99)}.${randomInt(0, 9)}`,
  totalCases: randomInt(50, 500),
  activeCases: randomInt(10, 100),
  recoveredCases: randomInt(30, 400),
  mortalityRate: randomFloat(0.5, 15),
  avgTreatmentDuration: randomInt(3, 90),
  avgCost: randomInt(5000, 150000),
}));

// Generate resource utilization data for last 90 days
export const resourceUtilizationDataset: ResourceUtilization[] = Array.from({ length: 90 * DEPARTMENTS.length }, (_, i) => {
  const dayIndex = Math.floor(i / DEPARTMENTS.length);
  const deptIndex = i % DEPARTMENTS.length;
  return {
    date: generateDate(89 - dayIndex),
    department: DEPARTMENTS[deptIndex],
    bedUtilization: randomFloat(60, 95),
    staffUtilization: randomFloat(70, 98),
    equipmentUtilization: randomFloat(50, 90),
    operatingRoomUtilization: randomFloat(40, 85),
    revenue: randomInt(50000, 500000),
    cost: randomInt(30000, 400000),
  };
});
