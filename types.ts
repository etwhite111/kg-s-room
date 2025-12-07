export interface UserProfile {
  id: string;
  name: string;
  age: number;
  university: string;
  major: string;
  bio: string;
  interests: string[];
  photos: string[];
  isVerified: boolean;
  mbti?: string;
}

export interface Match {
  id: string;
  userId: string;
  matchedAt: Date;
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount: number;
  user: UserProfile; // Denormalized for simplicity in demo
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isAiGenerated?: boolean;
}

export interface AiVibeCheckResult {
  vibe: string;
  compatibilityScore: number;
  icebreakers: string[];
  summary: string;
}

export enum AppScreen {
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  MATCHES = 'MATCHES',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}