import { z } from "zod";

// Performance Entry Schema
export const performanceEntrySchema = z.object({
  id: z.string(),
  link: z.string().url().optional().or(z.literal("")),
  title: z.string().optional().or(z.literal("")),
  views: z.number().optional(),
  reach: z.number().optional(),
  engagement: z.number().optional(),
  voiceArtist: z.string().optional().or(z.literal("")),
  scriptWriter: z.string().optional().or(z.literal("")),
  videoEditor: z.string().optional().or(z.literal("")),
  topicSelector: z.string().optional().or(z.literal("")),
  mojoReporter: z.string().optional().or(z.literal("")),
  jelaReporter: z.string().optional().or(z.literal("")),
  photoCard: z.string().optional().or(z.literal("")),
  seo: z.string().optional().or(z.literal("")),
  websiteNews: z.string().optional().or(z.literal("")),
  createdAt: z.string(), // ISO date string
});

export const insertPerformanceEntrySchema = performanceEntrySchema.omit({ id: true, createdAt: true });

export type PerformanceEntry = z.infer<typeof performanceEntrySchema>;
export type InsertPerformanceEntry = z.infer<typeof insertPerformanceEntrySchema>;

// Admin Settings Schema
export const adminSettingsSchema = z.object({
  currentMonth: z.string(), // Format: "YYYY-MM"
  employeeOfMonthMessage: z.string(),
});

export type AdminSettings = z.infer<typeof adminSettingsSchema>;

// YouTube Video Info Response
export const youtubeVideoInfoSchema = z.object({
  title: z.string(),
  views: z.number(),
});

export type YouTubeVideoInfo = z.infer<typeof youtubeVideoInfoSchema>;
