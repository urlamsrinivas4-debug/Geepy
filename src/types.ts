export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  iconName: string;
  image: string;
  category: "ac" | "plumbing" | "electrical" | "smarthome";
  benefits: string[];
  duration: string;
}

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  serviceType: string;
  details: string;
  city: string;
  address: string;
  status: "Pending Confirmation" | "Technician Assigned" | "Completed" | "Cancelled";
  technicianName: string;
  scheduledTime: string;
  price: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  verified: boolean;
  serviceUsed: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export interface RefundClaim {
  id: string;
  bookingId: string;
  serviceTitle: string;
  technicianName: string;
  technicianPhone: string;
  reason: "Wrong Number" | "Duplicate Lead" | "Fake Lead";
  evidence: string;
  refundAmount: number;
  status: "Pending" | "Approved" | "Rejected";
  date: string;
  payoutDate?: string;
}

export interface GeepyCustomer {
  id: string;
  name: string;
  phone: string;
  city: string;
  bookingsCount: number;
  totalSpent: number;
  trustScore: number;
  ratingByTech: number;
  badges: ("First Time" | "Repeat" | "Bronze" | "Silver" | "Gold" | "Diamond" | "High Risk")[];
}

export interface GeepyTechnician {
  id: string;
  name: string;
  phone: string;
  city: string;
  rating: number;
  trustScore: number;
  walletBalance: number;
  status: "Available" | "Busy" | "Offline";
  activePlan: "Free Trial" | "Basic" | "Platinum" | "Gold" | "Diamond";
  jobsCompleted: number;
  totalEarnings: number;
  badges: ("Verified" | "Bronze" | "Silver" | "Gold" | "Diamond" | "Top Performer" | "Verified Expert")[];
}

export interface SupportTicket {
  id: string;
  customerName: string;
  contact: string;
  category: string;
  message: string;
  status: "Open" | "In Progress" | "Resolved";
  date: string;
  priority: "Low" | "Medium" | "High" | "Critical";
}

export interface SystemNotification {
  id: string;
  title: string;
  body: string;
  recipient: "Customer" | "Technician" | "All";
  date: string;
  read: boolean;
}
