export type Role =
  | 'facilitator-priority'
  | 'facilitator-standard'
  | 'district-supervisor'
  | 'hq-director'
  | 'port-operations'
  | 'finance-admin';

export type ApplicationStatus =
  | 'Submitted'
  | 'District Review'
  | 'Sent Back'
  | 'HQ Approval'
  | 'Activated'
  | 'Rejected';

export type BookingStatus =
  | 'Draft'
  | 'Submitted'
  | 'Cargo Review'
  | 'HQ Approval'
  | 'Payment'
  | 'Port Validation'
  | 'AWB Generated'
  | 'Completed'
  | 'Waitlisted';

export type PaymentMode = 'Immediate' | 'Credit' | 'Hybrid';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: Role;
  roleLabel: string;
  customerType?: 'Priority' | 'Non-Priority';
}

export interface RegistrationApplication {
  id: string;
  companyName: string;
  cacNumber: string;
  category: 'Bulk' | 'SME' | 'Strategic' | 'Government';
  operationsMode: 'Containerized' | 'Non-Containerized';
  services: string[];
  pocName: string;
  phone: string;
  status: ApplicationStatus;
  submittedOn: string;
  priorityRequested: boolean;
  discountEligibility: string;
  creditThreshold: number;
  creditDays: number;
  documents: string[];
  remarks: string;
}

export interface Booking {
  id: string;
  customer: string;
  route: string;
  bookingDate: string;
  containers: string;
  commodity: string;
  grossWeight: number;
  hazardous: boolean;
  status: BookingStatus;
  paymentMode: PaymentMode;
  estimatedCharge: number;
  discount: number;
  creditDays: number;
  assignedTrain?: string;
  assignedWagon?: string;
  departure?: string;
}

export interface AuditEvent {
  id: string;
  user: string;
  action: string;
  module: string;
  status: string;
  timestamp: string;
  ipAddress: string;
  change: string;
}

export interface MasterRoute {
  id: string;
  route: string;
  baseRate: number;
  dailyCapacity: number;
  bookedCapacity: number;
  maintenanceBlock: boolean;
}

export interface TimelineEvent {
  label: string;
  status: string;
  timestamp: string;
  remarks: string;
}
