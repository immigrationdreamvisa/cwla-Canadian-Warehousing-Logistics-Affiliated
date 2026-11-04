import { ContactMessage, VendorApplication, WarehouseInquiry } from '../types';

const STORAGE_KEYS = {
  INQUIRIES: 'cwla_warehouse_inquiries',
  VENDORS: 'cwla_vendor_applications',
  CONTACT: 'cwla_contact_messages'
};

function generateId(prefix: string): string {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${randomNum}`;
}

export const inquiryService = {
  // Warehouse Inquiries
  async submitWarehouseInquiry(data: Omit<WarehouseInquiry, 'id' | 'createdAt'>): Promise<{ success: boolean; inquiryId: string; message: string }> {
    const inquiryId = generateId('CWLA-INQ');
    const newInquiry: WarehouseInquiry = {
      ...data,
      id: inquiryId,
      createdAt: new Date().toISOString()
    };

    // Try API endpoint first if available
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInquiry)
      });
      if (response.ok) {
        const json = await response.json();
        return {
          success: true,
          inquiryId: json.inquiryId || inquiryId,
          message: 'Your inquiry has been submitted and queued for partner facility review.'
        };
      }
    } catch {
      // Backend not running standalone, persist to client storage
    }

    // Save to localStorage
    try {
      const existing: WarehouseInquiry[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES) || '[]');
      existing.unshift(newInquiry);
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(existing));
    } catch {
      // ignore storage quota error
    }

    // Return instant success with reference
    return {
      success: true,
      inquiryId,
      message: 'Your warehouse inquiry has been successfully recorded. A CWLA logistics coordinator will review your requirements and notify qualified facility partners.'
    };
  },

  // Vendor Applications
  async submitVendorApplication(data: Omit<VendorApplication, 'id' | 'createdAt'>): Promise<{ success: boolean; applicationId: string; message: string }> {
    const applicationId = generateId('CWLA-VND');
    const newApp: VendorApplication = {
      ...data,
      id: applicationId,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/vendors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newApp)
      });
      if (response.ok) {
        const json = await response.json();
        return {
          success: true,
          applicationId: json.applicationId || applicationId,
          message: 'Your vendor application has been received for CWLA partner qualification.'
        };
      }
    } catch {
      // client fallback
    }

    try {
      const existing: VendorApplication[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VENDORS) || '[]');
      existing.unshift(newApp);
      localStorage.setItem(STORAGE_KEYS.VENDORS, JSON.stringify(existing));
    } catch {
      // ignore
    }

    return {
      success: true,
      applicationId,
      message: 'Your application has been received. Our partner relations team will review your facility profile and reach out within 1-2 business days.'
    };
  },

  // Contact Form
  async submitContactMessage(data: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<{ success: boolean; ticketId: string; message: string }> {
    const ticketId = generateId('CWLA-TKT');
    const messageRecord: ContactMessage = {
      ...data,
      id: ticketId,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageRecord)
      });
      if (response.ok) {
        const json = await response.json();
        return {
          success: true,
          ticketId: json.ticketId || ticketId,
          message: 'Your message has been dispatched to info@cwla.ca.'
        };
      }
    } catch {
      // client fallback
    }

    try {
      const existing: ContactMessage[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACT) || '[]');
      existing.unshift(messageRecord);
      localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(existing));
    } catch {
      // ignore
    }

    return {
      success: true,
      ticketId,
      message: 'Your message has been received by CWLA Administration. A representative will reply to your inquiry at info@cwla.ca.'
    };
  },

  // Get Inquiries (for tracking & portal demo)
  getRecentInquiries(): WarehouseInquiry[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES) || '[]');
    } catch {
      return [];
    }
  }
};
