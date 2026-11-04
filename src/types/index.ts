export type PageView = 
  | 'home' 
  | 'about' 
  | 'find-warehouse' 
  | 'certification' 
  | 'become-vendor' 
  | 'resources' 
  | 'how-it-works' 
  | 'contact';

export type WarehouseType = 
  | 'Dry Warehouse'
  | 'Co-Packing Facility'
  | 'Fulfillment Warehouse'
  | 'Refrigerated Warehouse'
  | '3PL & Distribution'
  | 'Cross-Docking';

export interface WarehouseInquiry {
  id?: string;
  warehouseType: WarehouseType | string;
  preferredCity: string;
  storageRequirements: string;
  palletEstimate?: string;
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  additionalRequirements?: string;
  createdAt?: string;
}

export interface VendorApplication {
  id?: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  primaryCity: string;
  servicesOffered: string[];
  facilitySizeSqFt: string;
  website?: string;
  notes?: string;
  createdAt?: string;
}

export interface ContactMessage {
  id?: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  imageUrl: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export interface CertificationPrinciple {
  number: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  auditChecklist: string[];
}

export interface ArticleItem {
  id: string;
  title: string;
  category: 'Warehousing' | '3PL' | 'Food Storage' | 'Technology' | 'Sustainability';
  readTime: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  content: string[];
}

export interface CityHub {
  name: string;
  province: string;
  headline: string;
  strategicImportance: string;
  facilityTypes: string[];
}
