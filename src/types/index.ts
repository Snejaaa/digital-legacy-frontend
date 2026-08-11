// Domain types for the Digital Legacy & Memory Platform.
// These define the shape of data that flows through the app.
// When Vijay's backend is ready, these types stay the same —
// only the service layer changes from mock to real API calls.

export type PrivacyLevel = 'private' | 'family' | 'public';

export type MemoryType = 'photo' | 'video' | 'voice' | 'document' | 'journal';

// A single memory — a photo, video, voice recording, or written moment
export interface Memory {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date string
  type: MemoryType;
  imageUrl?: string;
  albumId?: string;
  tags: string[];
  location?: string;
  privacy: PrivacyLevel;
  aiTags?: string[];      // from Gaurav's AI
  aiEvent?: string;       // from Gaurav's AI
  aiCaption?: string;     // from Gaurav's AI
}

// A collection of memories
export interface Album {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  date: string;
  memoryCount: number;
  privacy: PrivacyLevel;
}

// A journal entry — longer-form writing
export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: string;
  tags: string[];
  privacy: PrivacyLevel;
}

// A stored document — certificate, letter, contract, etc.
export interface DocumentItem {
  id: string;
  name: string;
  fileType: string;    // 'pdf', 'jpg', 'docx', etc.
  fileSize: string;    // human-readable size
  category: string;
  date: string;
  url?: string;
  privacy: PrivacyLevel;
}

// A person in the family tree
export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;   // 'Mother', 'Father', 'Sister', etc.
  birthDate?: string;
  photoUrl?: string;
  parentId?: string | null;
  spouseId?: string | null;
  bio?: string;
}

// AI-generated results
export interface VoiceTranscript {
  id: string;
  transcript: string;
  duration: string;
  date: string;
  audioUrl?: string;
}

export interface PhotoAnalysis {
  event: string;
  tags: string[];
  caption: string;
  confidence: number;
}

export interface LifeStory {
  id: string;
  title: string;
  content: string;
  date: string;
  memoryIds: string[];
}

// App notifications
export interface AppNotification {
  id: string;
  type: 'reminder' | 'info' | 'achievement' | 'share';
  title: string;
  message: string;
  date: string;
  read: boolean;
}

// Auth
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: 'user' | 'admin';
}

// Search result — can be any type of content
export interface SearchResult {
  id: string;
  type: 'memory' | 'album' | 'journal' | 'document' | 'person';
  title: string;
  subtitle: string;
  imageUrl?: string;
  date: string;
}

// Admin dashboard stats
export interface AdminStats {
  totalUsers: number;
  totalMemories: number;
  totalStorage: string;
  activeUsers: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
  memoryCount: number;
  storageUsed: string;
  status: 'active' | 'inactive';
}
