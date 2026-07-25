import { z } from 'zod';

export type Role = 'ADMIN' | 'CUSTOMER';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: Role;
  phone?: string;
  createdAt: number;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Design' | 'Structural' | 'Consulting' | 'Supervision';
  startingPrice: number;
  estimatedDuration: string;
  features: string[];
  images: string[];
  isActive: boolean;
  featured: boolean;
}

export interface Project {
  id: string;
  title: string;
  clientName: string;
  location: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Infrastructure';
  budget: number;
  areaSqFt: number;
  completionDate: number;
  description: string;
  challenges: string;
  solutions: string;
  images: string[];
  servicesUsed: string[];
}

export interface Booking {
  id: string;
  customerId: string;
  serviceId: string;
  status: 'PENDING' | 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  projectRequirements: string;
  preferredDate: number;
  budgetRange: string;
  documents: string[];
  createdAt: number;
}

export const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const BookingSchema = z.object({
  serviceId: z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Please select a date"),
  budgetRange: z.string().min(1, "Please select a budget range"),
  requirements: z.string().min(20, "Please provide more details about your project"),
});