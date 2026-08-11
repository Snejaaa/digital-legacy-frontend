// Mock data for the Digital Legacy & Memory Platform.
//
// This data simulates what Vijay's backend and Gaurav's AI will eventually provide.
// It lives here, separate from the UI, so when real APIs are ready
// we just swap the service layer — pages and components stay the same.

import type {
  Memory,
  Album,
  JournalEntry,
  DocumentItem,
  FamilyMember,
  AppNotification,
  VoiceTranscript,
  PhotoAnalysis,
  LifeStory,
  SearchResult,
  AdminStats,
  AdminUser,
  User,
} from '@/types';

// --- Current user (mock) ---
export const mockUser: User = {
  id: 'u1',
  name: 'Sneha',
  email: 'sneha@keepsake.app',
  avatarUrl: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  role: 'user',
};

// --- Memories ---
export const mockMemories: Memory[] = [
  {
    id: 'm1',
    title: 'Family Trip to the Mountains',
    description: 'Our summer getaway to the hills — hiking, campfires, and laughter that echoed through the valleys.',
    date: '2026-07-15',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/34408978/pexels-photo-34408978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a1',
    tags: ['travel', 'family', 'summer', 'mountains'],
    location: 'Himalayas, India',
    privacy: 'family',
    aiTags: ['mountains', 'hiking', 'nature', 'adventure'],
    aiEvent: 'Family Vacation',
    aiCaption: 'A breathtaking mountain adventure with the family, captured under clear summer skies.',
  },
  {
    id: 'm2',
    title: 'Graduation Day',
    description: 'The day years of hard work paid off. Walking across that stage felt like stepping into a new chapter.',
    date: '2025-06-20',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/38846533/pexels-photo-38846533.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a2',
    tags: ['graduation', 'achievement', 'education'],
    location: 'University Campus',
    privacy: 'public',
    aiTags: ['graduation', 'ceremony', 'celebration', 'achievement'],
    aiEvent: 'Graduation Ceremony',
    aiCaption: 'A proud graduation moment, marking the culmination of an academic journey.',
  },
  {
    id: 'm3',
    title: 'Birthday Celebration',
    description: 'Candles, cake, and the people who matter most. Another year of memories to cherish.',
    date: '2025-03-08',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/3859921/pexels-photo-3859921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a3',
    tags: ['birthday', 'celebration', 'cake', 'family'],
    location: 'Home',
    privacy: 'family',
    aiTags: ['birthday', 'cake', 'candles', 'celebration'],
    aiEvent: 'Birthday Party',
    aiCaption: 'A warm birthday celebration filled with candles, cake, and joy.',
  },
  {
    id: 'm4',
    title: 'Sunday Family Lunch',
    description: 'Three generations around one table. Stories, laughter, and Grandma\'s famous curry.',
    date: '2026-01-12',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/36799052/pexels-photo-36799052.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a1',
    tags: ['family', 'food', 'lunch', 'tradition'],
    location: 'Family Home',
    privacy: 'private',
    aiTags: ['dining', 'family', 'togetherness', 'meal'],
    aiEvent: 'Family Gathering',
    aiCaption: 'A lively family meal, with three generations sharing stories around the table.',
  },
  {
    id: 'm5',
    title: 'Hiking in the Snow',
    description: 'The trail was tough but the views were worth every step. Silence so deep you could hear your heartbeat.',
    date: '2025-12-03',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/25026852/pexels-photo-25026852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a1',
    tags: ['hiking', 'snow', 'winter', 'adventure'],
    location: 'Bucegi Mountains',
    privacy: 'family',
    aiTags: ['snow', 'hiking', 'mountains', 'winter'],
    aiEvent: 'Winter Hike',
    aiCaption: 'A snowy mountain hike, where adventure met breathtaking winter landscapes.',
  },
  {
    id: 'm6',
    title: 'A Warm Embrace',
    description: 'Sometimes a hug says everything words cannot.',
    date: '2026-02-14',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/6148908/pexels-photo-6148908.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a3',
    tags: ['love', 'family', 'embrace'],
    privacy: 'private',
    aiTags: ['embrace', 'joy', 'togetherness', 'affection'],
    aiEvent: 'Family Reunion',
    aiCaption: 'A heartfelt embrace, capturing the warmth of family bonds.',
  },
  {
    id: 'm7',
    title: 'Friends Over Dinner',
    description: 'Old friends, new stories, and a table that never felt empty.',
    date: '2025-11-22',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/3758010/pexels-photo-3758010.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a2',
    tags: ['friends', 'dinner', 'evening'],
    privacy: 'public',
    aiTags: ['dining', 'friends', 'joy', 'meal'],
    aiEvent: 'Dinner Party',
    aiCaption: 'A joyful dinner with friends, sharing laughter over a warm meal.',
  },
  {
    id: 'm8',
    title: 'Family Portrait',
    description: 'Five adults, one baby, and a moment we will look back on forever.',
    date: '2024-10-05',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/34763916/pexels-photo-34763916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a3',
    tags: ['portrait', 'family', 'milestone'],
    privacy: 'family',
    aiTags: ['portrait', 'family', 'outdoor', 'milestone'],
    aiEvent: 'Family Portrait',
    aiCaption: 'A beautiful family portrait, capturing generations together in one frame.',
  },
  {
    id: 'm9',
    title: 'Grandpa\'s Stories',
    description: 'Every evening he would sit outside and tell us tales from his youth. Those moments are etched in memory.',
    date: '2024-08-18',
    type: 'photo',
    imageUrl: 'https://images.pexels.com/photos/6148877/pexels-photo-6148877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    albumId: 'a1',
    tags: ['grandfather', 'stories', 'evening', 'heritage'],
    privacy: 'private',
    aiTags: ['elderly', 'family', 'outdoor', 'storytelling'],
    aiEvent: 'Family Gathering',
    aiCaption: 'A grandfather sharing stories outdoors, passing down memories to the next generation.',
  },
];

// --- Albums ---
export const mockAlbums: Album[] = [
  {
    id: 'a1',
    name: 'Family Adventures',
    description: 'Trips, hikes, and getaways with the people I love most.',
    coverUrl: 'https://images.pexels.com/photos/34408978/pexels-photo-34408978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2026-07-15',
    memoryCount: 28,
    privacy: 'family',
  },
  {
    id: 'a2',
    name: 'Milestones & Achievements',
    description: 'The moments that shaped who I am — graduations, first days, and proud accomplishments.',
    coverUrl: 'https://images.pexels.com/photos/38846533/pexels-photo-38846533.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2025-06-20',
    memoryCount: 15,
    privacy: 'public',
  },
  {
    id: 'a3',
    name: 'Celebrations',
    description: 'Birthdays, festivals, and every reason we gathered together.',
    coverUrl: 'https://images.pexels.com/photos/3859921/pexels-photo-3859921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2025-03-08',
    memoryCount: 42,
    privacy: 'family',
  },
  {
    id: 'a4',
    name: 'Quiet Moments',
    description: 'The in-between moments — a cup of tea, a book, a sunset.',
    coverUrl: 'https://images.pexels.com/photos/7920988/pexels-photo-7920988.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2024-12-01',
    memoryCount: 19,
    privacy: 'private',
  },
  {
    id: 'a5',
    name: 'Through the Years',
    description: 'A visual journey across decades, faces, and places that feel like home.',
    coverUrl: 'https://images.pexels.com/photos/8848784/pexels-photo-8848784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2024-01-15',
    memoryCount: 67,
    privacy: 'family',
  },
  {
    id: 'a6',
    name: 'Journeys Abroad',
    description: 'Cities explored, cultures experienced, and horizons broadened.',
    coverUrl: 'https://images.pexels.com/photos/2805045/pexels-photo-2805045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    date: '2023-09-10',
    memoryCount: 34,
    privacy: 'public',
  },
];

// --- Journal Entries ---
export const mockJournalEntries: JournalEntry[] = [
  {
    id: 'j1',
    title: 'A Letter to My Future Self',
    content: 'Today I sat by the window and thought about where I want to be in five years. Not in terms of career or money, but in terms of who I want to become. I want to be kinder. More patient. I want to remember the small things — the way the light hit the wall this morning, the sound of rain against the glass. I want to hold on to the feeling that life is happening right now, not someday.',
    date: '2026-08-01',
    mood: 'Reflective',
    tags: ['future', 'reflection', 'goals'],
    privacy: 'private',
  },
  {
    id: 'j2',
    title: 'The Day We Climbed to the Top',
    content: 'We started before sunrise. The air was cold and thin, and every step felt heavier than the last. But when we reached the summit, the world opened up below us — valleys, rivers, clouds resting on the peaks. I have never felt so small and so alive at the same time. I wish I could have bottled that feeling.',
    date: '2026-07-15',
    mood: 'Exhilarated',
    tags: ['travel', 'mountains', 'adventure'],
    privacy: 'family',
  },
  {
    id: 'j3',
    title: 'Grandma\'s Recipe Book',
    content: 'Mom brought over Grandma\'s old recipe book today. The pages are yellowed and stained with turmeric and oil — each mark a story. I spent the afternoon copying down her curry recipe, trying to get the handwriting right, trying to preserve something that feels like it is slipping through my fingers. Food is memory. I understand that now.',
    date: '2026-06-10',
    mood: 'Nostalgic',
    tags: ['family', 'grandmother', 'cooking', 'heritage'],
    privacy: 'private',
  },
  {
    id: 'j4',
    title: 'Morning Thoughts',
    content: 'There is something about early mornings that makes everything feel possible. The world is quiet, and for a few moments, it feels like it belongs entirely to you. I have been trying to hold on to that feeling throughout the day, but it always fades by noon. Maybe that is okay. Maybe the point is that it returns each morning.',
    date: '2026-05-22',
    mood: 'Calm',
    tags: ['morning', 'routine', 'mindfulness'],
    privacy: 'private',
  },
  {
    id: 'j5',
    title: 'First Day at the New Job',
    content: 'Nervous. Excited. A little terrified. I wore the blue shirt — the one that makes me feel confident. The team seems warm. The office has big windows. I think this is going to be good. I want to remember this day, the beginning of something, before it becomes ordinary.',
    date: '2025-09-01',
    mood: 'Hopeful',
    tags: ['career', 'new beginnings'],
    privacy: 'public',
  },
];

// --- Documents ---
export const mockDocuments: DocumentItem[] = [
  {
    id: 'd1',
    name: 'Birth Certificate.pdf',
    fileType: 'pdf',
    fileSize: '1.2 MB',
    category: 'Personal',
    date: '1995-03-08',
    privacy: 'private',
  },
  {
    id: 'd2',
    name: 'University Diploma.pdf',
    fileType: 'pdf',
    fileSize: '3.4 MB',
    category: 'Education',
    date: '2025-06-20',
    privacy: 'private',
  },
  {
    id: 'd3',
    name: 'Family Home Deed.pdf',
    fileType: 'pdf',
    fileSize: '5.1 MB',
    category: 'Property',
    date: '2018-04-12',
    privacy: 'private',
  },
  {
    id: 'd4',
    name: 'Passport Scan.jpg',
    fileType: 'jpg',
    fileSize: '2.8 MB',
    category: 'Personal',
    date: '2023-01-15',
    privacy: 'private',
  },
  {
    id: 'd5',
    name: 'Grandfather\'s Letter.jpg',
    fileType: 'jpg',
    fileSize: '4.2 MB',
    category: 'Family',
    date: '1985-11-03',
    privacy: 'family',
  },
  {
    id: 'd6',
    name: 'Insurance Policy.pdf',
    fileType: 'pdf',
    fileSize: '2.0 MB',
    category: 'Financial',
    date: '2024-03-01',
    privacy: 'private',
  },
  {
    id: 'd7',
    name: 'Wedding Photos Contract.pdf',
    fileType: 'pdf',
    fileSize: '0.8 MB',
    category: 'Legal',
    date: '2022-12-10',
    privacy: 'private',
  },
  {
    id: 'd8',
    name: 'Medical Records.pdf',
    fileType: 'pdf',
    fileSize: '6.5 MB',
    category: 'Health',
    date: '2025-05-18',
    privacy: 'private',
  },
];

// --- Family Members ---
export const mockFamilyMembers: FamilyMember[] = [
  {
    id: 'f1',
    name: 'Grandfather',
    relationship: 'Grandfather',
    birthDate: '1945-06-15',
    photoUrl: 'https://images.pexels.com/photos/30269649/pexels-photo-30269649.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: null,
    spouseId: 'f2',
    bio: 'A storyteller, a gardener, and the heart of our family.',
  },
  {
    id: 'f2',
    name: 'Grandmother',
    relationship: 'Grandmother',
    birthDate: '1948-03-22',
    photoUrl: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: null,
    spouseId: 'f1',
    bio: 'Her recipes hold our family together across generations.',
  },
  {
    id: 'f3',
    name: 'Father',
    relationship: 'Father',
    birthDate: '1972-09-10',
    photoUrl: 'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: 'f1',
    spouseId: 'f4',
    bio: 'Taught me the value of patience and hard work.',
  },
  {
    id: 'f4',
    name: 'Mother',
    relationship: 'Mother',
    birthDate: '1975-01-18',
    photoUrl: 'https://images.pexels.com/photos/35490806/pexels-photo-35490806.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: null,
    spouseId: 'f3',
    bio: 'The strongest person I know. Her love is unconditional.',
  },
  {
    id: 'f5',
    name: 'Sneha',
    relationship: 'Me',
    birthDate: '1995-03-08',
    photoUrl: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: 'f3',
    spouseId: null,
    bio: 'Building this memory vault, one moment at a time.',
  },
  {
    id: 'f6',
    name: 'Brother',
    relationship: 'Brother',
    birthDate: '1998-07-25',
    photoUrl: 'https://images.pexels.com/photos/36586364/pexels-photo-36586364.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    parentId: 'f3',
    spouseId: null,
    bio: 'Always making us laugh, even on the hardest days.',
  },
];

// --- Notifications ---
export const mockNotifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'reminder',
    title: 'Memory Anniversary',
    message: 'Today marks 1 year since your trip to the mountains. Revisit the memories?',
    date: '2026-08-10',
    read: false,
  },
  {
    id: 'n2',
    type: 'achievement',
    title: '100 Memories!',
    message: 'Congratulations! You have preserved 100 memories in your vault.',
    date: '2026-08-08',
    read: false,
  },
  {
    id: 'n3',
    type: 'share',
    title: 'Family member viewed your album',
    message: 'Your brother viewed the album "Family Adventures".',
    date: '2026-08-05',
    read: true,
  },
  {
    id: 'n4',
    type: 'info',
    title: 'AI Life Story Ready',
    message: 'Your AI-generated life story has been compiled from 12 memories.',
    date: '2026-08-01',
    read: true,
  },
  {
    id: 'n5',
    type: 'reminder',
    title: 'Important Date Approaching',
    message: 'Grandfather\'s birthday is in 5 days. Consider adding a memory.',
    date: '2026-07-28',
    read: true,
  },
];

// --- AI Mock Results ---
export const mockVoiceTranscript: VoiceTranscript = {
  id: 'v1',
  transcript: 'I remember the day we drove up to the mountains. The road wound higher and higher, and the air got cooler with every turn. When we finally arrived, the valley spread out below us like a painting. The kids ran ahead, laughing, and for a moment everything felt perfect. I want to remember this day forever — the light, the laughter, the feeling of being together.',
  duration: '1:42',
  date: '2026-08-10',
};

export const mockPhotoAnalysis: PhotoAnalysis = {
  event: 'Family Vacation',
  tags: ['mountains', 'hiking', 'nature', 'family', 'adventure', 'summer'],
  caption: 'A breathtaking summer adventure in the mountains, where family bonds grew stronger with every step.',
  confidence: 0.94,
};

export const mockLifeStory: LifeStory = {
  id: 'ls1',
  title: 'A Life in Moments',
  content: `Sneha was born on a spring morning in March, the kind of day where the world feels like it is waking up. From an early age, she was a collector of moments — pressing flowers between book pages, writing letters she never sent, and filling shoeboxes with photographs no one else thought to keep.

Her childhood was woven with the stories her grandfather told on the porch each evening, and the recipes her grandmother taught her with patient, flour-dusted hands. These became the threads that held her sense of family together.

In school, Sneha was quiet but observant. She noticed the things others walked past — the way light shifted across the classroom in the afternoon, the sound of rain against the window during exams. She carried this attentiveness into everything she did.

The mountains changed her. Standing at the summit that summer, with the valley spread below and her family beside her, she understood that life is not made of grand events alone. It is made of the small, ordinary moments we choose to remember.

Today, Sneha is building a vault — not of stone, but of memories. She believes that what we preserve becomes who we are. And that the act of remembering is, itself, a form of love.`,
  date: '2026-08-10',
  memoryIds: ['m1', 'm2', 'm3', 'm9', 'm4'],
};

// --- Search Results (combined) ---
export const mockSearchResults: SearchResult[] = [
  { id: 'm1', type: 'memory', title: 'Family Trip to the Mountains', subtitle: 'Himalayas, India · Jul 2026', imageUrl: 'https://images.pexels.com/photos/34408978/pexels-photo-34408978.jpeg?auto=compress&cs=tinysrgb&h=200&w=200', date: '2026-07-15' },
  { id: 'a1', type: 'album', title: 'Family Adventures', subtitle: '28 memories · Family', imageUrl: 'https://images.pexels.com/photos/34408978/pexels-photo-34408978.jpeg?auto=compress&cs=tinysrgb&h=200&w=200', date: '2026-07-15' },
  { id: 'j2', type: 'journal', title: 'The Day We Climbed to the Top', subtitle: 'Exhilarated · Jul 2026', date: '2026-07-15' },
  { id: 'm2', type: 'memory', title: 'Graduation Day', subtitle: 'University Campus · Jun 2025', imageUrl: 'https://images.pexels.com/photos/38846533/pexels-photo-38846533.jpeg?auto=compress&cs=tinysrgb&h=200&w=200', date: '2025-06-20' },
  { id: 'd2', type: 'document', title: 'University Diploma.pdf', subtitle: 'Education · 3.4 MB', date: '2025-06-20' },
  { id: 'f1', type: 'person', title: 'Grandfather', subtitle: 'Grandfather · b. 1945', imageUrl: 'https://images.pexels.com/photos/30269649/pexels-photo-30269649.jpeg?auto=compress&cs=tinysrgb&h=200&w=200', date: '1945-06-15' },
  { id: 'm3', type: 'memory', title: 'Birthday Celebration', subtitle: 'Home · Mar 2025', imageUrl: 'https://images.pexels.com/photos/3859921/pexels-photo-3859921.jpeg?auto=compress&cs=tinysrgb&h=200&w=200', date: '2025-03-08' },
  { id: 'j3', type: 'journal', title: 'Grandma\'s Recipe Book', subtitle: 'Nostalgic · Jun 2026', date: '2026-06-10' },
];

// --- Admin Data ---
export const mockAdminStats: AdminStats = {
  totalUsers: 1248,
  totalMemories: 8432,
  totalStorage: '1.2 TB',
  activeUsers: 342,
};

export const mockAdminUsers: AdminUser[] = [
  { id: 'u1', name: 'Sneha', email: 'sneha@keepsake.app', joinedDate: '2024-01-15', memoryCount: 100, storageUsed: '2.3 GB', status: 'active' },
  { id: 'u2', name: 'Vijay', email: 'vijay@keepsake.app', joinedDate: '2024-01-20', memoryCount: 85, storageUsed: '1.8 GB', status: 'active' },
  { id: 'u3', name: 'Gaurav', email: 'gaurav@keepsake.app', joinedDate: '2024-02-01', memoryCount: 42, storageUsed: '0.9 GB', status: 'active' },
  { id: 'u4', name: 'Priya Sharma', email: 'priya@gmail.com', joinedDate: '2024-03-12', memoryCount: 230, storageUsed: '5.1 GB', status: 'active' },
  { id: 'u5', name: 'Rahul Verma', email: 'rahul@gmail.com', joinedDate: '2024-05-08', memoryCount: 12, storageUsed: '0.3 GB', status: 'inactive' },
  { id: 'u6', name: 'Ananya Iyer', email: 'ananya@gmail.com', joinedDate: '2025-01-03', memoryCount: 178, storageUsed: '4.2 GB', status: 'active' },
];
