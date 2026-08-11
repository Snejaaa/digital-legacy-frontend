// Service layer for the Digital Legacy & Memory Platform.
//
// HOW THIS WORKS (for Sneha):
//   Every page calls these functions to get or save data.
//   Right now they return mock data from /src/data/mockData.ts.
//   When Vijay's backend is ready, we change ONLY these files —
//   the pages and components stay exactly the same.
//
//   Later, each function will look like:
//     const res = await fetch(`${API_URL}/memories`);
//     return res.json();
//   instead of returning mock arrays.

import type {
  Memory, Album, JournalEntry, DocumentItem, FamilyMember,
  AppNotification, VoiceTranscript, PhotoAnalysis, LifeStory,
  SearchResult, AdminStats, AdminUser, User,
} from '@/types';

import {
  mockMemories, mockAlbums, mockJournalEntries, mockDocuments,
  mockFamilyMembers, mockNotifications, mockVoiceTranscript,
  mockPhotoAnalysis, mockLifeStory, mockSearchResults,
  mockAdminStats, mockAdminUsers, mockUser,
} from '@/data/mockData';

// Simulate network delay so loading states show up
const delay = (ms: number = 400) => new Promise((r) => setTimeout(r, ms));

// --- Auth Service ---
export const authService = {
  async login(email: string, _password: string): Promise<User> {
    await delay(600);
    // Mock: accept any email/password
    return { ...mockUser, email };
  },

  async register(name: string, email: string, _password: string): Promise<User> {
    await delay(600);
    return { ...mockUser, name, email };
  },

  getCurrentUser(): User | null {
    return mockUser;
  },
};

// --- Memory Service ---
export const memoryService = {
  async getAll(): Promise<Memory[]> {
    await delay();
    return mockMemories;
  },

  async getById(id: string): Promise<Memory | undefined> {
    await delay();
    return mockMemories.find((m) => m.id === id);
  },

  async getByAlbum(albumId: string): Promise<Memory[]> {
    await delay();
    return mockMemories.filter((m) => m.albumId === albumId);
  },

  async getRecent(limit: number = 4): Promise<Memory[]> {
    await delay(300);
    return [...mockMemories]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit);
  },
};

// --- Album Service ---
export const albumService = {
  async getAll(): Promise<Album[]> {
    await delay();
    return mockAlbums;
  },

  async getById(id: string): Promise<Album | undefined> {
    await delay();
    return mockAlbums.find((a) => a.id === id);
  },
};

// --- Journal Service ---
export const journalService = {
  async getAll(): Promise<JournalEntry[]> {
    await delay();
    return mockJournalEntries;
  },

  async getById(id: string): Promise<JournalEntry | undefined> {
    await delay();
    return mockJournalEntries.find((j) => j.id === id);
  },
};

// --- Document Service ---
export const documentService = {
  async getAll(): Promise<DocumentItem[]> {
    await delay();
    return mockDocuments;
  },
};

// --- Family Service ---
export const familyService = {
  async getAll(): Promise<FamilyMember[]> {
    await delay();
    return mockFamilyMembers;
  },
};

// --- Notification Service ---
export const notificationService = {
  async getAll(): Promise<AppNotification[]> {
    await delay(300);
    return mockNotifications;
  },

  async getUnreadCount(): Promise<number> {
    return mockNotifications.filter((n) => !n.read).length;
  },
};

// --- AI Service ---
//   This is where Gaurav's AI functions will connect.
//   Right now they return mock results.
export const aiService = {
  async transcribeVoice(_audioBlob?: Blob): Promise<VoiceTranscript> {
    await delay(1500); // AI processing takes longer
    return mockVoiceTranscript;
  },

  async analyzePhoto(_photoUrl?: string): Promise<PhotoAnalysis> {
    await delay(1500);
    return mockPhotoAnalysis;
  },

  async generateCaption(_albumId: string): Promise<string> {
    await delay(1200);
    return mockPhotoAnalysis.caption;
  },

  async generateLifeStory(_memoryIds: string[]): Promise<LifeStory> {
    await delay(2000);
    return mockLifeStory;
  },
};

// --- Search Service ---
export const searchService = {
  async search(query: string): Promise<SearchResult[]> {
    await delay(400);
    if (!query.trim()) return mockSearchResults;
    const q = query.toLowerCase();
    return mockSearchResults.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q),
    );
  },
};

// --- Admin Service ---
export const adminService = {
  async getStats(): Promise<AdminStats> {
    await delay();
    return mockAdminStats;
  },

  async getUsers(): Promise<AdminUser[]> {
    await delay();
    return mockAdminUsers;
  },
};
