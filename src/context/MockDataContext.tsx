"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "donor" | "ngo" | "admin";

export interface SubGoal {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  source: "AI_GENERATED" | "MANUAL";
}

export interface Donation {
  id: string;
  campaignId: string;
  donorName: string;
  amount: number;
  date: string;
  channel: "ONLINE_FPX" | "ONLINE_CARD" | "OFFLINE_CASH" | "OFFLINE_QR";
  status: "PENDING" | "CONFIRMED" | "REFUNDED";
  paymentReference: string;
  taxExemptionRequired: boolean;
  allocationJson: Record<string, number> | null; // subGoalId -> percentage
  donorDetails?: {
    fullName: string;
    icNumber: string;
    address: string;
  };
}

export interface AuditLedgerEntry {
  id: string;
  disbursementRequestId: string;
  campaignId: string;
  amount: number;
  vendorName: string;
  purpose: string;
  aiConfidence: number;
  approvalType: "AI_AUTO" | "SUPER_ADMIN_OVERRIDE";
  approverName: string;
  overrideJustification?: string;
  receiptThumbnailUrl: string;
  publishedAt: string;
}

export interface ImpactReport {
  progressPercentage: number;
  photos: string[];
  familiesHelped: number;
  aiSummary: string;
  published: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  status: "DRAFT" | "PENDING_APPROVAL" | "LIVE" | "COMPLETED" | "CLOSED_SURPLUS_ROLLED_OVER";
  startDate: string;
  endDate: string;
  coverImage: string;
  superAdminNotes?: string;
  subGoals: SubGoal[];
  donationList: Donation[];
  auditLedger: AuditLedgerEntry[];
  impactReport: ImpactReport | null;
}

export interface NgoDetails {
  name: string;
  registrationNumber: string;
  bankAccount: string;
  bankName: string;
  verificationStatus: "PENDING" | "VERIFIED" | "LOCKED";
  verificationScore: number;
}

export interface DisbursementRequest {
  id: string;
  campaignId: string;
  subGoalId: string;
  amount: number;
  purpose: string;
  quotationUrl: string;
  receiptUrl: string | null;
  status: "QUOTATION_UPLOADED" | "RECEIPT_UPLOADED" | "PROCESSING" | "APPROVED" | "LOCKED" | "REJECTED";
  geminiStatus: "MATCH" | "MISMATCH" | null;
  geminiConfidence: number | null;
  geminiDiscrepancies: Array<{ field: string; quotationValue: string; receiptValue: string }> | null;
  approvedBy?: string;
  approvalNotes?: string;
  approvedAt?: string;
}

interface MockDataContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  ngo: NgoDetails;
  updateNgo: (details: Partial<NgoDetails>) => void;
  campaigns: Campaign[];
  createCampaign: (campaign: Omit<Campaign, "id" | "raisedAmount" | "donationList" | "auditLedger" | "impactReport">) => void;
  updateCampaignStatus: (id: string, status: Campaign["status"], adminNotes?: string) => void;
  addDonation: (donation: Omit<Donation, "id" | "date" | "status" | "paymentReference">) => Donation;
  disbursementRequests: DisbursementRequest[];
  createDisbursementRequest: (req: Omit<DisbursementRequest, "id" | "status" | "geminiStatus" | "geminiConfidence" | "geminiDiscrepancies">) => void;
  uploadReceiptForDisbursement: (id: string, fileName: string) => void;
  runDisbursementAudit: (id: string, forceMismatch?: boolean) => Promise<void>;
  overrideDisbursementRequest: (id: string, justification: string) => void;
  addOfflineCashBatch: (campaignId: string, rows: Array<{ donorName: string; amount: number; date: string; receiptName: string }>) => Promise<{ success: boolean; errors: string[] }>;
  publishImpactReport: (campaignId: string, details: { familiesHelped: number; photos: string[]; notes: string }) => void;
  releaseCampaignFunds: (campaignId: string, amount: number, purpose: string) => void;
  resetAllData: () => void;
}

const defaultCampaigns: Campaign[] = [
  {
    id: "campaign-1",
    title: "Clean Water Infrastructure in Rural Sabah",
    description: "Building gravity-fed water systems and water filtration pipelines for 15 villages in the Ranau district, ensuring long-term access to clean drinking water and reducing water-borne diseases.",
    targetAmount: 50000,
    raisedAmount: 38200,
    status: "LIVE",
    startDate: "2026-05-10",
    endDate: "2026-07-15",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    subGoals: [
      { id: "sg-1", name: "Pipes & Water Pumps", amount: 20000, percentage: 40, source: "AI_GENERATED" },
      { id: "sg-2", name: "Filtration Systems", amount: 12500, percentage: 25, source: "AI_GENERATED" },
      { id: "sg-3", name: "Community Training Workshops", amount: 10000, percentage: 20, source: "AI_GENERATED" },
      { id: "sg-4", name: "Project Delivery & Operations", amount: 7500, percentage: 15, source: "AI_GENERATED" }
    ],
    donationList: [
      {
        id: "d-1",
        campaignId: "campaign-1",
        donorName: "Harith bin Ahmad",
        amount: 200,
        date: "2026-06-01",
        channel: "ONLINE_FPX",
        status: "CONFIRMED",
        paymentReference: "FPX-882319028",
        taxExemptionRequired: true,
        allocationJson: { "sg-1": 40, "sg-2": 25, "sg-3": 20, "sg-4": 15 },
        donorDetails: {
          fullName: "Harith bin Ahmad",
          icNumber: "910405-14-5563",
          address: "12, Jalan Ampang, Kuala Lumpur, 50450"
        }
      },
      {
        id: "d-2",
        campaignId: "campaign-1",
        donorName: "Sarah Lim",
        amount: 1500,
        date: "2026-06-05",
        channel: "ONLINE_CARD",
        status: "CONFIRMED",
        paymentReference: "TXN-CARD-48821",
        taxExemptionRequired: false,
        allocationJson: null
      },
      {
        id: "d-3",
        campaignId: "campaign-1",
        donorName: "Yayasan Kebajikan",
        amount: 30000,
        date: "2026-06-08",
        channel: "ONLINE_FPX",
        status: "CONFIRMED",
        paymentReference: "FPX-112349051",
        taxExemptionRequired: true,
        allocationJson: { "sg-1": 50, "sg-2": 50, "sg-3": 0, "sg-4": 0 },
        donorDetails: {
          fullName: "Yayasan Kebajikan Jaya",
          icNumber: "199401034421",
          address: "Lot 102, Menara UOA, Bangsar, 59000 Kuala Lumpur"
        }
      }
    ],
    auditLedger: [
      {
        id: "al-1",
        disbursementRequestId: "req-old-1",
        campaignId: "campaign-1",
        amount: 15000,
        vendorName: "Borneo Water Solutions Sdn Bhd",
        purpose: "Initial deposit for HDPE pipes and water pumps",
        aiConfidence: 0.98,
        approvalType: "AI_AUTO",
        approverName: "AidWise AI Audit",
        receiptThumbnailUrl: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=200",
        publishedAt: "2026-06-02 11:20:00"
      }
    ],
    impactReport: null
  },
  {
    id: "campaign-2",
    title: "Mobile Clinic Supplies for B40 Families",
    description: "Procuring crucial medical diagnostic devices, diabetic testing kits, and generic medication for weekly mobile clinic trips serving B40 low-income neighborhoods around Klang Valley.",
    targetAmount: 30000,
    raisedAmount: 12000,
    status: "LIVE",
    startDate: "2026-05-20",
    endDate: "2026-08-01",
    coverImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    subGoals: [
      { id: "sg2-1", name: "Medical Devices", amount: 12000, percentage: 40, source: "AI_GENERATED" },
      { id: "sg2-2", name: "Prescription Medicine", amount: 7500, percentage: 25, source: "AI_GENERATED" },
      { id: "sg2-3", name: "First Aid Kits", amount: 6000, percentage: 20, source: "AI_GENERATED" },
      { id: "sg2-4", name: "Staff Travel & Operations", amount: 4500, percentage: 15, source: "AI_GENERATED" }
    ],
    donationList: [
      {
        id: "d-4",
        campaignId: "campaign-2",
        donorName: "Anonymous",
        amount: 500,
        date: "2026-06-10",
        channel: "ONLINE_FPX",
        status: "CONFIRMED",
        paymentReference: "FPX-900223192",
        taxExemptionRequired: false,
        allocationJson: null
      }
    ],
    auditLedger: [],
    impactReport: null
  },
  {
    id: "campaign-3",
    title: "Digital Literacy Kits for B40 Schools",
    description: "Providing tablets, learning software, and digital workbooks to low-income children in community centers, closing the education gap and empowering digital literacy.",
    targetAmount: 20000,
    raisedAmount: 5000,
    status: "LIVE",
    startDate: "2026-05-15",
    endDate: "2026-08-15",
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    subGoals: [
      { id: "sg3-1", name: "Tablets & Devices", amount: 8000, percentage: 40, source: "AI_GENERATED" },
      { id: "sg3-2", name: "Learning Workbooks", amount: 5000, percentage: 25, source: "AI_GENERATED" },
      { id: "sg3-3", name: "Teacher Training", amount: 4000, percentage: 20, source: "AI_GENERATED" },
      { id: "sg3-4", name: "Power & Charging Ops", amount: 3000, percentage: 15, source: "AI_GENERATED" }
    ],
    donationList: [
      {
        id: "d-5",
        campaignId: "campaign-3",
        donorName: "Amirul bin Zain",
        amount: 200,
        date: "2026-06-08",
        channel: "ONLINE_FPX",
        status: "CONFIRMED",
        paymentReference: "FPX-812390145",
        taxExemptionRequired: true,
        allocationJson: { "sg3-1": 40, "sg3-2": 25, "sg3-3": 20, "sg3-4": 15 },
        donorDetails: {
          fullName: "Amirul bin Zain",
          icNumber: "880504-10-5231",
          address: "44, Jalan Telawi, Bangsar, 59100 Kuala Lumpur"
        }
      }
    ],
    auditLedger: [],
    impactReport: null
  }
];

const defaultNgo: NgoDetails = {
  name: "Helping Hands Foundation",
  registrationNumber: "ROS-5524/2018-SEL",
  bankAccount: "1234567890",
  bankName: "Malayan Banking Berhad (Maybank)",
  verificationStatus: "PENDING",
  verificationScore: 0
};

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>("ngo");
  const [ngo, setNgo] = useState<NgoDetails>(defaultNgo);
  const [campaigns, setCampaigns] = useState<Campaign[]>(defaultCampaigns);
  const [disbursementRequests, setDisbursementRequests] = useState<DisbursementRequest[]>([]);

  // Hydrate states from localStorage
  useEffect(() => {
    const savedRole = localStorage.getItem("aidwise_role");
    if (savedRole) setRole(savedRole as UserRole);

    const savedNgo = localStorage.getItem("aidwise_ngo");
    if (savedNgo) {
      setNgo(JSON.parse(savedNgo));
    } else {
      // Seed default
      localStorage.setItem("aidwise_ngo", JSON.stringify(defaultNgo));
    }

    const savedCampaigns = localStorage.getItem("aidwise_campaigns");
    if (savedCampaigns) {
      setCampaigns(JSON.parse(savedCampaigns));
    } else {
      localStorage.setItem("aidwise_campaigns", JSON.stringify(defaultCampaigns));
    }

    const savedDisbursements = localStorage.getItem("aidwise_disbursements");
    if (savedDisbursements) {
      setDisbursementRequests(JSON.parse(savedDisbursements));
    }
  }, []);

  // Save states to localStorage
  const updateNgo = (details: Partial<NgoDetails>) => {
    setNgo((prev) => {
      const updated = { ...prev, ...details };
      localStorage.setItem("aidwise_ngo", JSON.stringify(updated));
      return updated;
    });
  };

  const saveCampaigns = (updated: Campaign[]) => {
    setCampaigns(updated);
    localStorage.setItem("aidwise_campaigns", JSON.stringify(updated));
  };

  const saveDisbursements = (updated: DisbursementRequest[]) => {
    setDisbursementRequests(updated);
    localStorage.setItem("aidwise_disbursements", JSON.stringify(updated));
  };

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    localStorage.setItem("aidwise_role", newRole);
  };

  const createCampaign = (camp: Omit<Campaign, "id" | "raisedAmount" | "donationList" | "auditLedger" | "impactReport">) => {
    const newCampaign: Campaign = {
      ...camp,
      id: `campaign-${Date.now()}`,
      raisedAmount: 0,
      donationList: [],
      auditLedger: [],
      impactReport: null
    };
    saveCampaigns([...campaigns, newCampaign]);
  };

  const updateCampaignStatus = (id: string, status: Campaign["status"], adminNotes?: string) => {
    const updated = campaigns.map((c) => {
      if (c.id === id) {
        return {
          ...c,
          status,
          superAdminNotes: adminNotes || c.superAdminNotes
        };
      }
      return c;
    });
    saveCampaigns(updated);
  };

  const addDonation = (don: Omit<Donation, "id" | "date" | "status" | "paymentReference">) => {
    const reference = don.channel.startsWith("OFFLINE") 
      ? `OFF-UUID-${Math.random().toString(36).substring(2, 11).toUpperCase()}`
      : `TXN-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
    
    const newDonation: Donation = {
      ...don,
      id: `d-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      status: "CONFIRMED",
      paymentReference: reference
    };

    const updated = campaigns.map((c) => {
      if (c.id === don.campaignId) {
        return {
          ...c,
          raisedAmount: c.raisedAmount + don.amount,
          donationList: [...c.donationList, newDonation]
        };
      }
      return c;
    });
    saveCampaigns(updated);
    return newDonation;
  };

  const createDisbursementRequest = (req: Omit<DisbursementRequest, "id" | "status" | "geminiStatus" | "geminiConfidence" | "geminiDiscrepancies">) => {
    const newRequest: DisbursementRequest = {
      ...req,
      id: `req-${Date.now()}`,
      status: "QUOTATION_UPLOADED",
      geminiStatus: null,
      geminiConfidence: null,
      geminiDiscrepancies: null
    };
    saveDisbursements([...disbursementRequests, newRequest]);
  };

  const uploadReceiptForDisbursement = (id: string, fileName: string) => {
    const updated = disbursementRequests.map((r) => {
      if (r.id === id) {
        return {
          ...r,
          receiptUrl: fileName,
          status: "RECEIPT_UPLOADED" as const
        };
      }
      return r;
    });
    saveDisbursements(updated);
  };

  const runDisbursementAudit = async (id: string, forceMismatch = false) => {
    // Phase 1: Set status to PROCESSING
    let currentRequests = disbursementRequests.map((r) => {
      if (r.id === id) {
        return { ...r, status: "PROCESSING" as const };
      }
      return r;
    });
    saveDisbursements(currentRequests);

    // Simulate 3 seconds processing latency
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Phase 2: Compute AI response
    const targetReq = currentRequests.find((r) => r.id === id);
    if (!targetReq) return;

    const shouldMismatch = forceMismatch || Math.random() < 0.35; // 35% chance or forced
    let geminiStatus: "MATCH" | "MISMATCH" = "MATCH";
    let confidence = 0.985; // High confidence (>95%)
    let discrepancies: DisbursementRequest["geminiDiscrepancies"] = null;

    if (shouldMismatch) {
      geminiStatus = "MISMATCH";
      confidence = 0.986; // AI is confident there's a discrepancy
      discrepancies = [
        {
          field: "Vendor Name",
          quotationValue: "Borneo Build Supplies",
          receiptValue: "Borneo Build Supply Corp"
        },
        {
          field: "Line Item: HDPE Pipes Quantity",
          quotationValue: "50 units @ RM200",
          receiptValue: "45 units @ RM220"
        },
        {
          field: "Total Amount",
          quotationValue: `RM${targetReq.amount.toFixed(2)}`,
          receiptValue: `RM${(targetReq.amount + 400).toFixed(2)}`
        }
      ];
    }

    const isApproved = geminiStatus === "MATCH" && confidence >= 0.95;

    const finalRequests = currentRequests.map((r) => {
      if (r.id === id) {
        return {
          ...r,
          status: isApproved ? ("APPROVED" as const) : ("LOCKED" as const),
          geminiStatus,
          geminiConfidence: confidence,
          geminiDiscrepancies: discrepancies
        };
      }
      return r;
    });

    saveDisbursements(finalRequests);

    // If approved, push to the campaign's Audit Ledger!
    if (isApproved) {
      const activeReq = finalRequests.find((r) => r.id === id);
      if (activeReq) {
        // Find campaign
        const updatedCampaigns = campaigns.map((c) => {
          if (c.id === activeReq.campaignId) {
            const ledgerEntry: AuditLedgerEntry = {
              id: `al-${Date.now()}`,
              disbursementRequestId: activeReq.id,
              campaignId: activeReq.campaignId,
              amount: activeReq.amount,
              vendorName: "Borneo Build Supplies",
              purpose: activeReq.purpose,
              aiConfidence: confidence,
              approvalType: "AI_AUTO",
              approverName: "AidWise AI Audit",
              receiptThumbnailUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=200",
              publishedAt: new Date().toISOString().replace("T", " ").substring(0, 19)
            };
            return {
              ...c,
              auditLedger: [...c.auditLedger, ledgerEntry]
            };
          }
          return c;
        });
        saveCampaigns(updatedCampaigns);
      }
    }
  };

  const overrideDisbursementRequest = (id: string, justification: string) => {
    const updatedReqs = disbursementRequests.map((r) => {
      if (r.id === id) {
        return {
          ...r,
          status: "APPROVED" as const,
          approvedBy: "Super-Admin",
          approvalNotes: justification,
          approvedAt: new Date().toISOString()
        };
      }
      return r;
    });
    saveDisbursements(updatedReqs);

    const activeReq = updatedReqs.find((r) => r.id === id);
    if (activeReq) {
      const updatedCampaigns = campaigns.map((c) => {
        if (c.id === activeReq.campaignId) {
          const ledgerEntry: AuditLedgerEntry = {
            id: `al-${Date.now()}`,
            disbursementRequestId: activeReq.id,
            campaignId: activeReq.campaignId,
            amount: activeReq.amount,
            vendorName: "Borneo Build Supplies (Overridden)",
            purpose: activeReq.purpose,
            aiConfidence: activeReq.geminiConfidence || 0.98,
            approvalType: "SUPER_ADMIN_OVERRIDE",
            approverName: "Super-Admin (Human Override)",
            overrideJustification: justification,
            receiptThumbnailUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=200",
            publishedAt: new Date().toISOString().replace("T", " ").substring(0, 19)
          };
          return {
            ...c,
            auditLedger: [...c.auditLedger, ledgerEntry]
          };
        }
        return c;
      });
      saveCampaigns(updatedCampaigns);
    }
  };

  const addOfflineCashBatch = async (
    campaignId: string, 
    rows: Array<{ donorName: string; amount: number; date: string; receiptName: string }>
  ): Promise<{ success: boolean; errors: string[] }> => {
    // Simulates OCR checks row-by-row
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const errors: string[] = [];
    const confirmedDonations: Donation[] = [];

    rows.forEach((row, index) => {
      if (!row.donorName) {
        errors.push(`Row ${index + 1}: Donor name is missing.`);
      }
      if (row.amount <= 0 || isNaN(row.amount)) {
        errors.push(`Row ${index + 1}: Amount must be a positive number.`);
      }
      // Simulating a 15% random failure on receipt date verification
      if (row.date && row.date.startsWith("2025")) {
        errors.push(`Row ${index + 1}: Receipt date mismatch. Physical receipt is dated 2026.`);
      }

      if (errors.length === 0) {
        confirmedDonations.push({
          id: `d-off-${Date.now()}-${index}`,
          campaignId,
          donorName: row.donorName,
          amount: row.amount,
          date: row.date || new Date().toISOString().split("T")[0],
          channel: "OFFLINE_CASH",
          status: "CONFIRMED",
          paymentReference: `OFF-BATCH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          taxExemptionRequired: false,
          allocationJson: null
        });
      }
    });

    if (errors.length > 0) {
      return { success: false, errors };
    }

    // Apply all donations
    const updated = campaigns.map((c) => {
      if (c.id === campaignId) {
        const addedAmount = confirmedDonations.reduce((sum, d) => sum + d.amount, 0);
        return {
          ...c,
          raisedAmount: c.raisedAmount + addedAmount,
          donationList: [...c.donationList, ...confirmedDonations]
        };
      }
      return c;
    });

    saveCampaigns(updated);
    return { success: true, errors: [] };
  };

  const publishImpactReport = (campaignId: string, details: { familiesHelped: number; photos: string[]; notes: string }) => {
    // Simulate AI summary generation
    const aiSummary = `Through the collective contributions of our donors, the project successfully delivered targeted outcomes. Key accomplishments include supporting ${details.familiesHelped} families and executing the designated milestones as verified by the AI audit trail. The disbursements match the budget allocation percentages precisely, demonstrating 100% accountability in fund routing.`;
    
    const updated = campaigns.map((c) => {
      if (c.id === campaignId) {
        return {
          ...c,
          impactReport: {
            progressPercentage: 100,
            photos: details.photos.length > 0 ? details.photos : [
              "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400"
            ],
            familiesHelped: details.familiesHelped,
            aiSummary,
            published: true
          }
        };
      }
      return c;
    });

    saveCampaigns(updated);
  };

  const releaseCampaignFunds = (campaignId: string, amount: number, purpose: string) => {
    const reqId = `req-${Date.now()}`;
    const updated = campaigns.map((c) => {
      if (c.id === campaignId) {
        const ledgerEntry: AuditLedgerEntry = {
          id: `al-${Date.now()}`,
          disbursementRequestId: reqId,
          campaignId,
          amount,
          vendorName: "Borneo Build Supplies",
          purpose,
          aiConfidence: 0.985,
          approvalType: "AI_AUTO",
          approverName: "AidWise AI Audit",
          receiptThumbnailUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=200",
          publishedAt: new Date().toISOString().replace("T", " ").substring(0, 19)
        };
        return {
          ...c,
          auditLedger: [...c.auditLedger, ledgerEntry]
        };
      }
      return c;
    });
    saveCampaigns(updated);

    const newRequest: DisbursementRequest = {
      id: reqId,
      campaignId,
      subGoalId: "sg-1",
      amount,
      purpose,
      quotationUrl: "vendor_quotation_borneo_pipes.pdf",
      receiptUrl: "vendor_receipt_borneo_pipes.pdf",
      status: "APPROVED" as const,
      geminiStatus: "MATCH" as const,
      geminiConfidence: 0.985,
      geminiDiscrepancies: null,
      approvedBy: "AI_AUTO",
      approvedAt: new Date().toISOString()
    };
    saveDisbursements([...disbursementRequests, newRequest]);
  };

  const resetAllData = () => {
    localStorage.removeItem("aidwise_role");
    localStorage.removeItem("aidwise_ngo");
    localStorage.removeItem("aidwise_campaigns");
    localStorage.removeItem("aidwise_disbursements");
    setRole("ngo");
    setNgo(defaultNgo);
    setCampaigns(defaultCampaigns);
    setDisbursementRequests([]);
  };

  return (
    <MockDataContext.Provider
      value={{
        role,
        setRole: handleRoleChange,
        ngo,
        updateNgo,
        campaigns,
        createCampaign,
        updateCampaignStatus,
        addDonation,
        disbursementRequests,
        createDisbursementRequest,
        uploadReceiptForDisbursement,
        runDisbursementAudit,
        overrideDisbursementRequest,
        addOfflineCashBatch,
        publishImpactReport,
        releaseCampaignFunds,
        resetAllData
      }}
    >
      {children}
    </MockDataContext.Provider>
  );
}

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error("useMockData must be used within a MockDataProvider");
  }
  return context;
}
