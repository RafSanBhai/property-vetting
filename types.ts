
export enum TransferMode {
  SALE = 'Sale',
  GIFT = 'Gift',
  HEBA = 'Heba',
  INHERITANCE = 'Inheritance',
  EXCHANGE = 'Exchange',
  PARTITION = 'Partition',
  LEASE = 'Lease',
  ALLOTMENT = 'Allotment',
  OTHER = 'Other'
}

export interface OwnershipEntry {
  id: string;
  owners: string[]; // List of names (Joint owners/Transferees)
  fatherHusbandNames?: string[]; // Optional names for each owner
  startDate: string; 
  endDate: string;   
  modeOfTransfer: TransferMode;
  deedNo?: string;
  deedDate?: string;
  subRegistryOffice?: string;
  remarks?: string;
  isOrigin?: boolean;
}

export interface Project {
  id: string;
  title: string;
  propertyDescription: string;
  location: string;
  createdAt: number;
  updatedAt: number;
  entries: OwnershipEntry[];
}

export interface ChainValidationResult {
  hasGap: boolean;
  hasOverlap: boolean;
  messages: string[];
}
