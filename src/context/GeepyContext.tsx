import React, { createContext, useContext, useState, useEffect } from "react";
import { ServiceItem, RefundClaim, GeepyCustomer, GeepyTechnician, SupportTicket, SystemNotification } from "../types";

export type TechStatus = "Available" | "Busy" | "Offline";
export type SubscriptionPlanName = "Free Trial" | "Basic" | "Platinum" | "Gold" | "Diamond";

export interface TechProfile {
  name: string;
  phone: string;
  city: string;
  rating: number;
  walletBalance: number;
  status: TechStatus;
  activePlan: SubscriptionPlanName;
  leadCost: number;
  nextJobQueueEnabled: boolean;
  totalEarnings: number;
  jobsCompletedCount: number;
  joinedDate: string;
}

export interface WalletTransaction {
  id: string;
  type: "Credit" | "Debit";
  amount: number;
  description: string;
  date: string;
}

export interface GeepyBooking {
  id: string;
  customerName: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  price: number;
  basePrice: number;
  gstAmount: number;
  safetyCoverFee: number;
  city: string;
  address: string;
  date: string;
  timeSlot: string;
  latitude: number;
  longitude: number;
  status: "Pending Allocation" | "Searching Tech" | "Accepted" | "Arriving" | "Arrived" | "In Progress" | "Completed" | "Cancelled";
  assignedTechId?: string;
  assignedTechName?: string;
  assignedTechPhone?: string;
  assignedTechRating?: number;
  startOtp: string;
  completeOtp: string;
  paymentStatus: "Pending" | "Paid";
  paymentMethod?: "Cash" | "UPI" | "Card";
  warrantyExpiryDate?: string;
  liveLat?: number;
  liveLng?: number;
}

export interface LeadItem {
  bookingId: string;
  serviceTitle: string;
  price: number;
  city: string;
  distance: number;
  expiresInSeconds: number;
  basePrice: number;
}

interface GeepyContextType {
  bookings: GeepyBooking[];
  setBookings: React.Dispatch<React.SetStateAction<GeepyBooking[]>>;
  activeBookingId: string | null;
  setActiveBookingId: (id: string | null) => void;
  techProfile: TechProfile;
  setTechProfile: React.Dispatch<React.SetStateAction<TechProfile>>;
  transactions: WalletTransaction[];
  incomingLeads: LeadItem[];
  setIncomingLeads: React.Dispatch<React.SetStateAction<LeadItem[]>>;
  createBooking: (bookingData: Omit<GeepyBooking, "id" | "status" | "startOtp" | "completeOtp" | "paymentStatus">) => GeepyBooking;
  acceptLead: (bookingId: string) => boolean;
  rejectLead: (bookingId: string) => void;
  rechargeWallet: (amount: number, method: string) => void;
  purchasePlan: (plan: SubscriptionPlanName) => void;
  setTechStatus: (status: TechStatus) => void;
  toggleNextJobQueue: () => void;
  verifyStartOtp: (bookingId: string, otp: string) => boolean;
  verifyCompleteOtp: (bookingId: string, otp: string) => boolean;
  simulateTechMovement: (bookingId: string) => void;
  payForBooking: (bookingId: string, method: "UPI" | "Card") => void;
  
  // SaaS Admin State and Actions
  refundClaims: RefundClaim[];
  submitRefundClaim: (claim: Omit<RefundClaim, "id" | "status" | "date">) => void;
  reviewRefundClaim: (claimId: string, status: "Approved" | "Rejected") => void;
  customers: GeepyCustomer[];
  rateCustomerByTech: (customerId: string, rating: number) => void;
  updateCustomerTrustScore: (customerId: string, score: number) => void;
  updateCustomerBadges: (customerId: string, badges: ("First Time" | "Repeat" | "Bronze" | "Silver" | "Gold" | "Diamond" | "High Risk")[]) => void;
  technicians: GeepyTechnician[];
  rateTechByCustomer: (techId: string, rating: number) => void;
  updateTechTrustScore: (techId: string, score: number) => void;
  updateTechBadges: (techId: string, badges: ("Verified" | "Bronze" | "Silver" | "Gold" | "Diamond" | "Top Performer" | "Verified Expert")[]) => void;
  supportTickets: SupportTicket[];
  createSupportTicket: (ticket: Omit<SupportTicket, "id" | "status" | "date">) => void;
  updateTicketStatus: (ticketId: string, status: "Open" | "In Progress" | "Resolved") => void;
  systemNotifications: SystemNotification[];
  addSystemNotification: (notif: Omit<SystemNotification, "id" | "date" | "read">) => void;
  markNotificationRead: (id: string) => void;
}

const defaultTechProfile: TechProfile = {
  name: "Ramesh Kumar",
  phone: "+91 97718 04304",
  city: "Bengaluru",
  rating: 4.9,
  walletBalance: 350,
  status: "Available",
  activePlan: "Free Trial",
  leadCost: 0, // Free leads during free trial
  nextJobQueueEnabled: false,
  totalEarnings: 8400,
  jobsCompletedCount: 12,
  joinedDate: "July 01, 2026",
};

const PLAN_LEAD_COSTS: Record<SubscriptionPlanName, number> = {
  "Free Trial": 0,
  "Basic": 150,
  "Platinum": 140,
  "Gold": 120,
  "Diamond": 100,
};

const GeepyContext = createContext<GeepyContextType | undefined>(undefined);

export function GeepyProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<GeepyBooking[]>(() => {
    const saved = localStorage.getItem("geepy_db_bookings");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeBookingId, setActiveBookingId] = useState<string | null>(() => {
    return localStorage.getItem("geepy_db_active_id") || null;
  });

  const [techProfile, setTechProfile] = useState<TechProfile>(() => {
    const saved = localStorage.getItem("geepy_db_tech_profile");
    return saved ? JSON.parse(saved) : defaultTechProfile;
  });

  const [transactions, setTransactions] = useState<WalletTransaction[]>(() => {
    const saved = localStorage.getItem("geepy_db_transactions");
    return saved ? JSON.parse(saved) : [
      {
        id: "TXN-1001",
        type: "Credit",
        amount: 500,
        description: "Welcome Wallet Bonus",
        date: "2026-07-01 10:30 AM",
      },
    ];
  });

  const [incomingLeads, setIncomingLeads] = useState<LeadItem[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("geepy_db_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (activeBookingId) {
      localStorage.setItem("geepy_db_active_id", activeBookingId);
    } else {
      localStorage.removeItem("geepy_db_active_id");
    }
  }, [activeBookingId]);

  useEffect(() => {
    localStorage.setItem("geepy_db_tech_profile", JSON.stringify(techProfile));
  }, [techProfile]);

  useEffect(() => {
    localStorage.setItem("geepy_db_transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Lead dispatch timers
  useEffect(() => {
    if (incomingLeads.length === 0) return;

    const timer = setInterval(() => {
      setIncomingLeads((prev) => {
        const updated = prev
          .map((lead) => ({ ...lead, expiresInSeconds: lead.expiresInSeconds - 1 }))
          .filter((lead) => {
            if (lead.expiresInSeconds <= 0) {
              // Simulate system auto-routing lead to next 5 technicians because no one accepted
              setBookings((currentBookings) =>
                currentBookings.map((b) => {
                  if (b.id === lead.bookingId && b.status === "Searching Tech") {
                    // Reset or extend search to next batch
                    return { ...b, status: "Searching Tech" };
                  }
                  return b;
                })
              );
              return false; // Remove this lead from current technician
            }
            return true;
          });
        return updated;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [incomingLeads]);

  const createBooking = (bookingData: Omit<GeepyBooking, "id" | "status" | "startOtp" | "completeOtp" | "paymentStatus">) => {
    const startOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const completeOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const id = "GP-" + Math.floor(100000 + Math.random() * 900000);

    const newBooking: GeepyBooking = {
      ...bookingData,
      id,
      status: "Searching Tech",
      startOtp,
      completeOtp,
      paymentStatus: "Pending",
      liveLat: bookingData.latitude + 0.015, // Put technician a bit away initially
      liveLng: bookingData.longitude + 0.015,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setActiveBookingId(id);

    // AI Lead distribution simulation:
    // If the technician is Online ("Available") and operates in the same city,
    // trigger a live lead notification for them in the dashboard after 2 seconds!
    setTimeout(() => {
      setTechProfile((currentProfile) => {
        if (
          (currentProfile.status === "Available" || (currentProfile.status === "Busy" && currentProfile.nextJobQueueEnabled)) &&
          currentProfile.city === bookingData.city
        ) {
          const newLead: LeadItem = {
            bookingId: id,
            serviceTitle: bookingData.serviceTitle,
            price: bookingData.price,
            city: bookingData.city,
            distance: parseFloat((0.8 + Math.random() * 2.5).toFixed(1)),
            expiresInSeconds: 90,
            basePrice: bookingData.basePrice,
          };
          setIncomingLeads((prevLeads) => {
            // Avoid duplicate additions
            if (prevLeads.some((l) => l.bookingId === id)) return prevLeads;
            return [newLead, ...prevLeads];
          });
        }
        return currentProfile;
      });
    }, 2000);

    return newBooking;
  };

  const acceptLead = (bookingId: string): boolean => {
    const lead = incomingLeads.find((l) => l.bookingId === bookingId);
    if (!lead) return false;

    // Check wallet balance
    const cost = techProfile.leadCost;
    if (techProfile.walletBalance < cost) {
      alert(`Oye! Insufficient balance in your lead wallet. This lead costs ₹${cost}, but your balance is ₹${techProfile.walletBalance}. Please recharge your wallet, Ji!`);
      return false;
    }

    // Process payment / lead deduction
    setTechProfile((prev) => {
      const nextBalance = prev.walletBalance - cost;
      const status: TechStatus = "Busy"; // Change status to busy when they accept a lead

      // Create transaction if cost > 0
      if (cost > 0) {
        const txn: WalletTransaction = {
          id: "TXN-" + Math.floor(2000 + Math.random() * 8000),
          type: "Debit",
          amount: cost,
          description: `Lead Bid Accepted: ${lead.serviceTitle}`,
          date: new Date().toLocaleString(),
        };
        setTransactions((prevTx) => [txn, ...prevTx]);
      }

      return {
        ...prev,
        walletBalance: nextBalance,
        status,
      };
    });

    // Update booking in DB
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            status: "Accepted",
            assignedTechId: "GP-TECH-Ramesh",
            assignedTechName: techProfile.name,
            assignedTechPhone: techProfile.phone,
            assignedTechRating: techProfile.rating,
          };
        }
        return b;
      })
    );

    // Remove from incoming leads
    setIncomingLeads((prev) => prev.filter((l) => l.bookingId !== bookingId));

    // Start movement simulation
    simulateTechMovement(bookingId);

    return true;
  };

  const rejectLead = (bookingId: string) => {
    setIncomingLeads((prev) => prev.filter((l) => l.bookingId !== bookingId));
  };

  const rechargeWallet = (amount: number, method: string) => {
    setTechProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + amount,
    }));

    const txn: WalletTransaction = {
      id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
      type: "Credit",
      amount,
      description: `Wallet Top-Up (${method})`,
      date: new Date().toLocaleString(),
    };
    setTransactions((prevTx) => [txn, ...prevTx]);
  };

  const purchasePlan = (plan: SubscriptionPlanName) => {
    const plansPricing: Record<SubscriptionPlanName, number> = {
      "Free Trial": 0,
      "Basic": 4999,
      "Platinum": 9999,
      "Gold": 14999,
      "Diamond": 24999,
    };

    const cost = plansPricing[plan];
    if (techProfile.walletBalance < cost) {
      alert(`Oh ho! Insufficient wallet balance to purchase the ${plan} subscription. Price is ₹${cost}, but you have ₹${techProfile.walletBalance}. Please recharge first!`);
      return;
    }

    setTechProfile((prev) => {
      const nextBalance = prev.walletBalance - cost;
      
      if (cost > 0) {
        const txn: WalletTransaction = {
          id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
          type: "Debit",
          amount: cost,
          description: `Upgraded to ${plan} Plan`,
          date: new Date().toLocaleString(),
        };
        setTransactions((prevTx) => [txn, ...prevTx]);
      }

      return {
        ...prev,
        walletBalance: nextBalance,
        activePlan: plan,
        leadCost: PLAN_LEAD_COSTS[plan],
      };
    });

    alert(`Balle Balle! Successfully subscribed to ${plan} subscription plan! Your lead cost is now ₹${PLAN_LEAD_COSTS[plan]} per genuine lead.`);
  };

  const setTechStatus = (status: TechStatus) => {
    setTechProfile((prev) => ({ ...prev, status }));
  };

  const toggleNextJobQueue = () => {
    setTechProfile((prev) => ({ ...prev, nextJobQueueEnabled: !prev.nextJobQueueEnabled }));
  };

  const verifyStartOtp = (bookingId: string, otp: string): boolean => {
    const b = bookings.find((bk) => bk.id === bookingId);
    if (!b || b.startOtp !== otp) {
      return false;
    }

    setBookings((prev) =>
      prev.map((bk) => {
        if (bk.id === bookingId) {
          return { ...bk, status: "In Progress" };
        }
        return bk;
      })
    );
    return true;
  };

  const verifyCompleteOtp = (bookingId: string, otp: string): boolean => {
    const b = bookings.find((bk) => bk.id === bookingId);
    if (!b || b.completeOtp !== otp) {
      return false;
    }

    // Job completed! Update profile earnings & status
    setBookings((prev) =>
      prev.map((bk) => {
        if (bk.id === bookingId) {
          const expiryDate = new Date();
          expiryDate.setDate(expiryDate.getDate() + 30); // 30-day warranty

          return {
            ...bk,
            status: "Completed",
            warrantyExpiryDate: expiryDate.toLocaleDateString(),
          };
        }
        return bk;
      })
    );

    // Calculate income for tech (e.g. 80% of total price is technician payout)
    const techEarnings = b ? Math.round(b.basePrice * 0.8) : 0;

    setTechProfile((prev) => ({
      ...prev,
      status: "Available", // Goes back to available
      totalEarnings: prev.totalEarnings + techEarnings,
      jobsCompletedCount: prev.jobsCompletedCount + 1,
    }));

    return true;
  };

  // Simulate movement from tech location to customer location
  const simulateTechMovement = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    let stepCount = 0;
    const interval = setInterval(() => {
      setBookings((currentBookings) => {
        return currentBookings.map((b) => {
          if (b.id === bookingId) {
            stepCount++;
            
            // Bring technician closer to customer coordinates
            const latDiff = (b.latitude - (b.liveLat || b.latitude)) / (5 - stepCount + 1);
            const lngDiff = (b.longitude - (b.liveLng || b.longitude)) / (5 - stepCount + 1);

            const nextLat = (b.liveLat || b.latitude) + latDiff;
            const nextLng = (b.liveLng || b.longitude) + lngDiff;

            let nextStatus = b.status;
            if (stepCount === 1) {
              nextStatus = "Arriving";
            } else if (stepCount >= 4) {
              nextStatus = "Arrived";
              clearInterval(interval);
            }

            return {
              ...b,
              liveLat: nextLat,
              liveLng: nextLng,
              status: nextStatus as any,
            };
          }
          return b;
        });
      });
    }, 4000); // Shift every 4 seconds
  };

  const payForBooking = (bookingId: string, method: "UPI" | "Card") => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            paymentStatus: "Paid",
            paymentMethod: method,
          };
        }
        return b;
      })
    );
  };

  // =========================================================================
  // SAAS ADMIN STATE & SIMULATION ENGINES
  // =========================================================================

  // 1. Refund claims
  const [refundClaims, setRefundClaims] = useState<RefundClaim[]>(() => {
    const saved = localStorage.getItem("geepy_db_refund_claims");
    return saved ? JSON.parse(saved) : [
      {
        id: "CLM-9021",
        bookingId: "GP-89312",
        serviceTitle: "Split AC Deep Servicing",
        technicianName: "Ramesh Kumar",
        technicianPhone: "+91 97718 04304",
        reason: "Fake Lead",
        evidence: "Address doesn't exist and customer phone is switched off.",
        refundAmount: 150,
        status: "Pending",
        date: "2026-07-18 02:30 PM",
      },
      {
        id: "CLM-9018",
        bookingId: "GP-41235",
        serviceTitle: "Pipeline Fix",
        technicianName: "Amit Singh",
        technicianPhone: "+91 9123456789",
        reason: "Wrong Number",
        evidence: "Called customer twice, some other person answered saying wrong number.",
        refundAmount: 120,
        status: "Approved",
        date: "2026-07-17 11:15 AM",
        payoutDate: "2026-07-17 12:00 PM"
      }
    ];
  });

  // 2. Customers List
  const [customers, setCustomers] = useState<GeepyCustomer[]>(() => {
    const saved = localStorage.getItem("geepy_db_customers");
    return saved ? JSON.parse(saved) : [
      {
        id: "CUST-401",
        name: "Srinivas Rao",
        phone: "+91 9876543210",
        city: "Bengaluru",
        bookingsCount: 3,
        totalSpent: 1497,
        trustScore: 92,
        ratingByTech: 4.8,
        badges: ["Repeat", "Bronze"]
      },
      {
        id: "CUST-402",
        name: "Pooja Sharma",
        phone: "+91 9123456789",
        city: "Delhi NCR",
        bookingsCount: 8,
        totalSpent: 5192,
        trustScore: 98,
        ratingByTech: 4.9,
        badges: ["Repeat", "Gold", "Diamond"]
      },
      {
        id: "CUST-403",
        name: "Vikram Malhotra",
        phone: "+91 9003841103",
        city: "Bengaluru",
        bookingsCount: 1,
        totalSpent: 499,
        trustScore: 85,
        ratingByTech: 4.5,
        badges: ["First Time"]
      },
      {
        id: "CUST-404",
        name: "Rahul Verma",
        phone: "+91 9548231023",
        city: "Mumbai",
        bookingsCount: 2,
        totalSpent: 1998,
        trustScore: 32,
        ratingByTech: 2.1,
        badges: ["High Risk"]
      }
    ];
  });

  // 3. Technicians List
  const [technicians, setTechnicians] = useState<GeepyTechnician[]>(() => {
    const saved = localStorage.getItem("geepy_db_technicians");
    return saved ? JSON.parse(saved) : [
      {
        id: "GP-TECH-Ramesh",
        name: "Ramesh Kumar",
        phone: "+91 97718 04304",
        city: "Bengaluru",
        rating: 4.9,
        trustScore: 99,
        walletBalance: 350,
        status: "Available",
        activePlan: "Free Trial",
        jobsCompleted: 12,
        totalEarnings: 8400,
        badges: ["Verified", "Verified Expert", "Top Performer"]
      },
      {
        id: "GP-TECH-Amit",
        name: "Amit Singh",
        phone: "+91 9123456789",
        city: "Delhi NCR",
        rating: 4.8,
        trustScore: 95,
        walletBalance: 620,
        status: "Busy",
        activePlan: "Platinum",
        jobsCompleted: 45,
        totalEarnings: 31200,
        badges: ["Verified", "Silver", "Top Performer"]
      },
      {
        id: "GP-TECH-Suresh",
        name: "Suresh Prasad",
        phone: "+91 9556810234",
        city: "Mumbai",
        rating: 4.2,
        trustScore: 81,
        walletBalance: 120,
        status: "Offline",
        activePlan: "Basic",
        jobsCompleted: 8,
        totalEarnings: 4500,
        badges: ["Verified", "Bronze"]
      },
      {
        id: "GP-TECH-Pavan",
        name: "Pavan Kalyan",
        phone: "+91 9441235102",
        city: "Hyderabad",
        rating: 4.95,
        trustScore: 100,
        walletBalance: 1540,
        status: "Available",
        activePlan: "Diamond",
        jobsCompleted: 110,
        totalEarnings: 98000,
        badges: ["Verified", "Gold", "Diamond", "Verified Expert", "Top Performer"]
      }
    ];
  });

  // 4. Support Tickets
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem("geepy_db_support_tickets");
    return saved ? JSON.parse(saved) : [
      {
        id: "TCK-801",
        customerName: "Srinivas Rao",
        contact: "+91 9876543210",
        category: "AC Servicing Issue",
        message: "AC cooling was great but water started leaking from indoor unit after technician left.",
        status: "Open",
        priority: "High",
        date: "2026-07-18 10:00 AM"
      },
      {
        id: "TCK-802",
        customerName: "Ramesh Kumar (Tech)",
        contact: "+91 97718 04304",
        category: "Wallet Top-up delay",
        message: "I paid ₹1000 via UPI but my wallet took 5 mins to update. Please check Gateway.",
        status: "Resolved",
        priority: "Medium",
        date: "2026-07-15 09:30 AM"
      }
    ];
  });

  // 5. System Notifications
  const [systemNotifications, setSystemNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem("geepy_db_notifications");
    return saved ? JSON.parse(saved) : [
      {
        id: "NOT-001",
        title: "Monsoon Rush AC Alert",
        body: "Monsoon humidity is spiking. Send gas audit reminder to customers in Mumbai.",
        recipient: "All",
        date: "2026-07-18 09:00 AM",
        read: false
      },
      {
        id: "NOT-002",
        title: "Wallet Credit Alert",
        body: "Your wallet balance was credited ₹150 for lead GP-41235 wrong number refund.",
        recipient: "Technician",
        date: "2026-07-17 12:00 PM",
        read: true
      }
    ];
  });

  // Synchronize dynamic lists to localStorage
  useEffect(() => {
    localStorage.setItem("geepy_db_refund_claims", JSON.stringify(refundClaims));
  }, [refundClaims]);

  useEffect(() => {
    localStorage.setItem("geepy_db_customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("geepy_db_technicians", JSON.stringify(technicians));
  }, [technicians]);

  useEffect(() => {
    localStorage.setItem("geepy_db_support_tickets", JSON.stringify(supportTickets));
  }, [supportTickets]);

  useEffect(() => {
    localStorage.setItem("geepy_db_notifications", JSON.stringify(systemNotifications));
  }, [systemNotifications]);

  // Sync active techProfile state to technicians list
  useEffect(() => {
    setTechnicians(prev => prev.map(t => {
      if (t.id === "GP-TECH-Ramesh") {
        return {
          ...t,
          walletBalance: techProfile.walletBalance,
          status: techProfile.status,
          activePlan: techProfile.activePlan,
          rating: techProfile.rating,
          jobsCompleted: techProfile.jobsCompletedCount,
          totalEarnings: techProfile.totalEarnings,
        };
      }
      return t;
    }));
  }, [techProfile]);

  // Submit Refund Claim Action
  const submitRefundClaim = (claim: Omit<RefundClaim, "id" | "status" | "date">) => {
    const newClaim: RefundClaim = {
      ...claim,
      id: "CLM-" + Math.floor(1000 + Math.random() * 9000),
      status: "Pending",
      date: new Date().toLocaleString(),
    };
    setRefundClaims(prev => [newClaim, ...prev]);
    
    addSystemNotification({
      title: "Lead Refund Requested",
      body: `Technician ${claim.technicianName} claimed ₹${claim.refundAmount} refund for Lead ${claim.bookingId} (${claim.reason}).`,
      recipient: "All",
    });
  };

  // Review Refund Claim Action
  const reviewRefundClaim = (claimId: string, status: "Approved" | "Rejected") => {
    setRefundClaims(prev => prev.map(c => {
      if (c.id === claimId) {
        if (c.status !== "Pending") return c; // Already handled

        const updatedClaim = {
          ...c,
          status,
          payoutDate: status === "Approved" ? new Date().toLocaleString() : undefined,
        };

        if (status === "Approved") {
          // Refund technician wallet
          if (c.technicianName === "Ramesh Kumar" || c.technicianPhone === "+91 97718 04304") {
            setTechProfile(prevProfile => {
              const nextBalance = prevProfile.walletBalance + c.refundAmount;
              const txn: WalletTransaction = {
                id: "TXN-" + Math.floor(20000 + Math.random() * 80000),
                type: "Credit",
                amount: c.refundAmount,
                description: `Refund Approved: ${c.reason} for Lead ${c.bookingId}`,
                date: new Date().toLocaleString(),
              };
              setTransactions(prevTx => [txn, ...prevTx]);
              return { ...prevProfile, walletBalance: nextBalance };
            });
          } else {
            setTechnicians(prevTechs => prevTechs.map(t => {
              if (t.name === c.technicianName || t.phone === c.technicianPhone) {
                return { ...t, walletBalance: t.walletBalance + c.refundAmount };
              }
              return t;
            }));
          }

          addSystemNotification({
            title: "Refund Claim Approved! 💸",
            body: `Your refund of ₹${c.refundAmount} for lead ${c.bookingId} has been credited to your lead wallet.`,
            recipient: "Technician",
          });
        } else {
          addSystemNotification({
            title: "Refund Claim Rejected ✕",
            body: `Your refund claim of ₹${c.refundAmount} for lead ${c.bookingId} was reviewed and rejected.`,
            recipient: "Technician",
          });
        }

        return updatedClaim;
      }
      return c;
    }));
  };

  // Customers actions
  const rateCustomerByTech = (customerId: string, rating: number) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        const newRating = parseFloat(((c.ratingByTech * c.bookingsCount + rating) / (c.bookingsCount + 1)).toFixed(1));
        return {
          ...c,
          ratingByTech: newRating,
          bookingsCount: c.bookingsCount + 1,
        };
      }
      return c;
    }));
  };

  const updateCustomerTrustScore = (customerId: string, score: number) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        return { ...c, trustScore: score };
      }
      return c;
    }));
  };

  const updateCustomerBadges = (customerId: string, badges: ("First Time" | "Repeat" | "Bronze" | "Silver" | "Gold" | "Diamond" | "High Risk")[]) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        return { ...c, badges };
      }
      return c;
    }));
  };

  // Technicians actions
  const rateTechByCustomer = (techId: string, rating: number) => {
    setTechnicians(prev => prev.map(t => {
      if (t.id === techId) {
        const newRating = parseFloat(((t.rating * t.jobsCompleted + rating) / (t.jobsCompleted + 1)).toFixed(1));
        return {
          ...t,
          rating: newRating,
          jobsCompleted: t.jobsCompleted + 1,
        };
      }
      return t;
    }));

    if (techId === "GP-TECH-Ramesh") {
      setTechProfile(prev => {
        const newRating = parseFloat(((prev.rating * prev.jobsCompletedCount + rating) / (prev.jobsCompletedCount + 1)).toFixed(1));
        return {
          ...prev,
          rating: newRating,
          jobsCompletedCount: prev.jobsCompletedCount + 1,
        };
      });
    }
  };

  const updateTechTrustScore = (techId: string, score: number) => {
    setTechnicians(prev => prev.map(t => {
      if (t.id === techId) {
        return { ...t, trustScore: score };
      }
      return t;
    }));
  };

  const updateTechBadges = (techId: string, badges: ("Verified" | "Bronze" | "Silver" | "Gold" | "Diamond" | "Top Performer" | "Verified Expert")[]) => {
    setTechnicians(prev => prev.map(t => {
      if (t.id === techId) {
        return { ...t, badges };
      }
      return t;
    }));
  };

  // Support Tickets
  const createSupportTicket = (ticket: Omit<SupportTicket, "id" | "status" | "date">) => {
    const newTicket: SupportTicket = {
      ...ticket,
      id: "TCK-" + Math.floor(800 + Math.random() * 200),
      status: "Open",
      date: new Date().toLocaleString(),
    };
    setSupportTickets(prev => [newTicket, ...prev]);

    addSystemNotification({
      title: "Support Ticket Registered",
      body: `Ticket ${newTicket.id} registered for ${ticket.customerName}: "${ticket.category}".`,
      recipient: "All",
    });
  };

  const updateTicketStatus = (ticketId: string, status: "Open" | "In Progress" | "Resolved") => {
    setSupportTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return { ...t, status };
      }
      return t;
    }));
  };

  // Notifications
  const addSystemNotification = (notif: Omit<SystemNotification, "id" | "date" | "read">) => {
    const newNotif: SystemNotification = {
      ...notif,
      id: "NOT-" + Math.floor(100 + Math.random() * 900),
      date: new Date().toLocaleString(),
      read: false,
    };
    setSystemNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setSystemNotifications(prev => prev.map(n => {
      if (n.id === id) {
        return { ...n, read: true };
      }
      return n;
    }));
  };

  return (
    <GeepyContext.Provider
      value={{
        bookings,
        setBookings,
        activeBookingId,
        setActiveBookingId,
        techProfile,
        setTechProfile,
        transactions,
        incomingLeads,
        setIncomingLeads,
        createBooking,
        acceptLead,
        rejectLead,
        rechargeWallet,
        purchasePlan,
        setTechStatus,
        toggleNextJobQueue,
        verifyStartOtp,
        verifyCompleteOtp,
        simulateTechMovement,
        payForBooking,
        refundClaims,
        submitRefundClaim,
        reviewRefundClaim,
        customers,
        rateCustomerByTech,
        updateCustomerTrustScore,
        updateCustomerBadges,
        technicians,
        rateTechByCustomer,
        updateTechTrustScore,
        updateTechBadges,
        supportTickets,
        createSupportTicket,
        updateTicketStatus,
        systemNotifications,
        addSystemNotification,
        markNotificationRead,
      }}
    >
      {children}
    </GeepyContext.Provider>
  );
}

export function useGeepy() {
  const context = useContext(GeepyContext);
  if (!context) {
    throw new Error("useGeepy must be used within a GeepyProvider");
  }
  return context;
}
