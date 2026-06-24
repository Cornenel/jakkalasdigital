import { z } from "zod";
import { contactServices } from "./data";

const serviceValues = [...contactServices] as [string, ...string[]];

const saPhoneRegex = /^(\+27|0)[6-8][0-9]{8}$|^(\+27|0)[1-9][0-9]{8}$/;

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  businessName: z
    .string()
    .min(2, "Business name must be at least 2 characters")
    .max(150, "Business name must not exceed 150 characters")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email must not exceed 254 characters")
    .trim()
    .toLowerCase(),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20, "Phone number must not exceed 20 characters")
    .regex(
      /^[+\d\s()-]+$/,
      "Phone number may only contain digits, spaces, and +()-"
    )
    .trim(),
  service: z.enum(serviceValues, {
    message: "Please select a valid service",
  }),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must not exceed 5000 characters")
    .trim(),
  privacyConsent: z.literal(true, {
    message: "You must consent to the processing of your personal information",
  }),
  marketingConsent: z.boolean().optional().default(false),
  honeypot: z.string().max(0, "Invalid submission").optional().default(""),
  sourcePage: z.string().max(500).optional().default("/contact"),
  formType: z.string().max(100).optional().default("contact"),
  location: z.string().max(150).optional(),
  industry: z.string().max(150).optional(),
  websiteUrl: z.string().max(500).optional(),
  mainChallenge: z.string().max(1000).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const consentRecordSchema = z.object({
  name: z.string().max(100).optional(),
  email: z.string().email().max(254).optional(),
  phone: z.string().max(20).optional(),
  businessName: z.string().max(150).optional(),
  message: z.string().max(5000).optional(),
  privacyConsent: z.boolean(),
  marketingConsent: z.boolean(),
  sourcePage: z.string().max(500),
  formType: z.string().max(100),
  userAgent: z.string().max(1000).optional(),
  ipAddress: z.string().max(45).optional(),
  timestamp: z.string().datetime(),
});

export type ConsentRecord = z.infer<typeof consentRecordSchema>;

export function normalizeSaPhone(phone: string): string {
  return phone.replace(/\s/g, "");
}

export function isValidSaPhone(phone: string): boolean {
  const normalized = normalizeSaPhone(phone);
  return saPhoneRegex.test(normalized) || normalized.length >= 10;
}
