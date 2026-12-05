import React, { useEffect, useRef, useState } from 'react';
import {
  User,
  Sliders,
  Bell,
  Database,
  Check,
  Zap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Download,
  Trash2,
  RotateCcw,
  LogOut,
  AlertTriangle,
  Sparkles,
  X,
  ArrowLeft,
  ChevronDown,
  Target,
  Layers,
  FileText,
  Upload
} from 'lucide-react';

// ============================================================================
// 1. TYPESCRIPT INTERFACES
// ============================================================================

export type SettingsSectionId = 'account' | 'quiz' | 'notifications' | 'data';

export type BatchOption = 'Batch 24' | 'Batch 23' | 'Batch 22' | 'Batch 21';
export type SemesterOption = `Semester ${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`;
export type SmartPracticeFocus = 'weak-areas' | 'balanced' | 'past-papers';
export type AvatarCategory = 'all' | 'anime' | 'comic' | 'critters' | 'vibes';
export type BuiltInAvatarId =
  | 'shinobi'
  | 'scout'
  | 'sorcerer'
  | 'kitsune'
  | 'straw-hat'
  | 'samurai'
  | 'web-mask'
  | 'dark-knight'
  | 'cyber-bot'
  | 'astro'
  | 'mecha'
  | 'lofi-cat'
  | 'capybara'
  | 'chill-frog'
  | 'shiba'
  | 'red-panda'
  | 'ghost'
  | 'januda'
  | 'boba'
  | 'pixel-alien';

export interface MoraSettingsState {
  // Account
  displayName: string;
  email: string;
  batch: BatchOption | '';
  semester: SemesterOption | '';
  googleConnected: boolean;
  // Avatar
  avatarPreset: BuiltInAvatarId | '';
  avatarBg: string;
  avatarPhotoUrl: string | null;
  // Quiz & Study
  dailyGoal: number | null;
  smartFocus: SmartPracticeFocus | null;
  // Notifications
  dailyReminder: boolean;
  reminderTime: string;
  streakProtectionAlert: boolean;
}

export interface MoraSettingsProps {
  initialSettings: Pick<MoraSettingsState, 'displayName' | 'email' | 'batch' | 'semester' | 'googleConnected' | 'avatarPreset' | 'avatarBg' | 'avatarPhotoUrl'>;
  googleEmail?: string;
  legacyAvatar: React.ReactNode;
  onBack: () => void;
  onSignOut: () => Promise<void>;
  onSaveProfile: (name: string, email: string) => Promise<string>;
  onSetBatch: (batch: BatchOption) => Promise<BatchOption>;
  onUploadAvatar: (input: HTMLInputElement) => Promise<string>;
  onSaveAvatar: (preset: BuiltInAvatarId | '', background: string, keepPhoto: boolean) => Promise<void>;
  onChangePassword: (current: string, next: string) => Promise<void>;
  onGoogle: () => Promise<boolean | null>;
  onClearFlags: () => Promise<void>;
  onExport: () => void;
}

// ============================================================================
// 2. DEFAULTS & CURATED COLORFUL AVATAR GLYPHS
// ============================================================================

const AVATAR_BG_SWATCHES = [
  '#E0F2FE', // Sky
  '#EAFAEE', // Mint
  '#FEF3C7', // Sunlit Yellow
  '#FFE4E6', // Soft Coral
  '#EDE9FE', // Lavender
  '#FFFFFF', // Pure White
  '#1E293B'  // Midnight Slate
];

const AVATAR_CATALOG: {
  id: BuiltInAvatarId;
  label: string;
  category: Exclude<AvatarCategory, 'all'>;
}[] = [
  // Anime & Ninja
  { id: 'shinobi', label: 'Shinobi', category: 'anime' },
  { id: 'scout', label: 'Scout', category: 'anime' },
  { id: 'sorcerer', label: 'Sorcerer', category: 'anime' },
  { id: 'kitsune', label: 'Kitsune', category: 'anime' },
  { id: 'straw-hat', label: 'Straw Hat', category: 'anime' },
  { id: 'samurai', label: 'Ronin', category: 'anime' },
  // Comic & Cyber
  { id: 'web-mask', label: 'Web Mask', category: 'comic' },
  { id: 'dark-knight', label: 'Night Cowl', category: 'comic' },
  { id: 'cyber-bot', label: 'Cyber Bot', category: 'comic' },
  { id: 'astro', label: 'Astro', category: 'comic' },
  { id: 'mecha', label: 'Mecha', category: 'comic' },
  // Chill Critters
  { id: 'lofi-cat', label: 'Lo-Fi Cat', category: 'critters' },
  { id: 'capybara', label: 'Capybara', category: 'critters' },
  { id: 'chill-frog', label: 'Chill Frog', category: 'critters' },
  { id: 'shiba', label: 'Cool Shiba', category: 'critters' },
  { id: 'red-panda', label: 'Red Panda', category: 'critters' },
  // Study Vibes
  { id: 'ghost', label: '2 AM Ghost', category: 'vibes' },
  { id: 'januda', label: 'Mini Januda', category: 'vibes' },
  { id: 'boba', label: 'Boba', category: 'vibes' },
  { id: 'pixel-alien', label: 'Alien', category: 'vibes' }
];

export function isBuiltInAvatar(value?: string): value is BuiltInAvatarId {
  return AVATAR_CATALOG.some(item => item.id === value);
}

interface StudentAvatarProps {
  preset: BuiltInAvatarId | '';
  legacy?: React.ReactNode;
  bgColor: string;
  photoUrl: string | null;
  size?: 'sm' | 'md' | 'lg';
}

export const BuiltInAvatarGlyph: React.FC<{ preset: BuiltInAvatarId }> = ({ preset }) => {
  // 1. Shinobi (Deep Navy Hood, Crimson Headband, Metallic Plate & Sharp Eyes)
  if (preset === 'shinobi') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M12 64C14 51 22 46 32 46C42 46 50 51 52 64H12Z" fill="#1E293B" />
        <path d="M25 47L32 54L39 47" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M48 25C53 23 57 21 60 23C57 26 53 27 49 28Z" fill="#DC2626" />
        <path d="M48 27C53 28 57 31 59 34C55 34 51 32 48 30Z" fill="#EF4444" />
        <circle cx="32" cy="31" r="18" fill="#1E293B" />
        <path d="M15 31C15 21 22 14 32 14C42 14 49 21 49 31" fill="#334155" />
        <rect x="19" y="27" width="26" height="10" rx="5" fill="#FDE6C4" />
        <ellipse cx="26" cy="32" rx="2.3" ry="2.6" fill="#140404" />
        <ellipse cx="38" cy="32" rx="2.3" ry="2.6" fill="#140404" />
        <circle cx="26.8" cy="31.1" r="0.8" fill="#FFFFFF" />
        <circle cx="38.8" cy="31.1" r="0.8" fill="#FFFFFF" />
        <path d="M14 23C20 20 44 20 50 23V28C44 26 20 26 14 28V23Z" fill="#EF4444" />
        <rect x="23" y="20.5" width="18" height="7" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
        <path d="M27 24H37" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="25.2" cy="24" r="0.8" fill="#64748B" />
        <circle cx="38.8" cy="24" r="0.8" fill="#64748B" />
        <path d="M16 36C21 40 43 40 48 36C46 44 40 49 32 49C24 49 18 44 16 36Z" fill="#0F172A" />
      </svg>
    );
  }

  // 2. Survey Scout (AOT-Inspired Forest Green Cloak, Hood & Twin-Wing Emblem)
  if (preset === 'scout') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M10 64L15 36C17 20 23 13 32 13C41 13 47 20 49 36L54 64H10Z" fill="#15803D" />
        <path d="M15 64L19 42H45L49 64H15Z" fill="#166534" />
        <ellipse cx="32" cy="30" rx="11.5" ry="12.5" fill="#0F172A" />
        <path d="M24.5 30.5C26 29.2 28.5 29.2 29.8 30.8C28.2 31.8 25.8 31.8 24.5 30.5Z" fill="#86EFAC" />
        <path d="M39.5 30.5C38 29.2 35.5 29.2 34.2 30.8C35.8 31.8 38.2 31.8 39.5 30.5Z" fill="#86EFAC" />
        <path d="M20 34C20 22 25 16 32 16C39 16 44 22 44 34" stroke="#22C55E" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="32" cy="43.5" r="3" fill="#FACC15" stroke="#A16207" strokeWidth="1.2" />
        <path d="M32 58L22 49L26 54L21 53L27 59L32 58Z" fill="#3B82F6" />
        <path d="M32 58L42 49L38 54L43 53L37 59L32 58Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // 3. Blindfold Sorcerer (Spiky Silver Hair, Dark High Collar & Cyan Energy)
  if (preset === 'sorcerer') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="24" fill="#38BDF8" fillOpacity="0.16" />
        <path d="M13 64C15 51 22 46 32 46C42 46 49 51 51 64H13Z" fill="#1E293B" />
        <path d="M23 46H41V53C41 55 37 57 32 57C27 57 23 55 23 53V46Z" fill="#0F172A" />
        <circle cx="32" cy="52" r="1.6" fill="#FACC15" />
        <ellipse cx="32" cy="34" rx="13.5" ry="14.5" fill="#FDE8D7" />
        <path
          d="M17 31L13 22L20 23L21 12L28 18L33 9L38 18L45 12L44 23L51 22L47 31C42 26 22 26 17 31Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect x="17.5" y="27" width="29" height="9" rx="4" fill="#0F172A" />
        <path d="M22 30.5H31" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M28 41.5C30.5 43.2 33.8 43 36 41" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // 4. Web Mask (Bold Crimson Comic Mask, Web Lines & Crisp White Lenses)
  if (preset === 'web-mask') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M14 64C16 53 23 49 32 49C41 49 48 53 50 64H14Z" fill="#1D4ED8" />
        <path d="M23 50L32 56L41 50L43 64H21L23 50Z" fill="#DC2626" />
        <ellipse cx="32" cy="31" rx="18" ry="20.5" fill="#EF4444" />
        <path d="M32 10.5C42 10.5 50 19.5 50 31C50 42.5 42 51.5 32 51.5" fill="#DC2626" fillOpacity="0.35" />
        <path d="M32 11V51M15 26L49 36M49 26L15 36M21 15L43 47M43 15L21 47" stroke="#7F1D1D" strokeOpacity="0.28" strokeWidth="1.2" />
        <ellipse cx="32" cy="31" rx="11" ry="13" stroke="#7F1D1D" strokeOpacity="0.22" strokeWidth="1.1" />
        <path
          d="M17.5 27.5C21 26.2 26.8 28.5 29.2 33.8C25.8 38.2 19.6 36.8 17.5 27.5Z"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M46.5 27.5C43 26.2 37.2 28.5 34.8 33.8C38.2 38.2 44.4 36.8 46.5 27.5Z"
          fill="#FFFFFF"
          stroke="#140404"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 5. Kitsune Mask (Ivory Japanese Fox Mask with Vermilion & Gold Accents)
  if (preset === 'kitsune') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M12 32H52" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M17 29L15 11L28 21Z" fill="#FFFDF9" stroke="#E2E8F0" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M47 29L49 11L36 21Z" fill="#FFFDF9" stroke="#E2E8F0" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M18.5 25L17.5 15.5L25 21.5Z" fill="#EF4444" />
        <path d="M45.5 25L46.5 15.5L39 21.5Z" fill="#EF4444" />
        <path
          d="M15 29C15 21 22 18 32 18C42 18 49 21 49 29C49 41 40 52 32 54C24 52 15 41 15 29Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.4"
        />
        <path d="M32 21L35 26L32 30L29 26L32 21Z" fill="#EF4444" />
        <path d="M18 37C21 38 23.5 39.5 25 42" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M46 37C43 38 40.5 39.5 39 42" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="24" cy="24" r="1.6" fill="#F59E0B" />
        <circle cx="40" cy="24" r="1.6" fill="#F59E0B" />
        <path d="M20.5 32.5C23 30.5 26.5 31 28.5 33.5" stroke="#140404" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M43.5 32.5C41 30.5 37.5 31 35.5 33.5" stroke="#140404" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M30 44.5H34L32 47L30 44.5Z" fill="#140404" />
      </svg>
    );
  }

  // 6. Straw Hat (Golden Wide-Brim Hat, Red Ribbon & Confident Grin)
  if (preset === 'straw-hat') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M14 64C16 53 23 49 32 49C41 49 48 53 50 64H14Z" fill="#DC2626" />
        <path d="M26 50L32 58L38 50" fill="#FDE6C4" />
        <ellipse cx="32" cy="39" rx="13" ry="12.5" fill="#FDE6C4" />
        <path d="M19 35C24 38 40 38 45 35V38C40 41 24 41 19 38V35Z" fill="#B45309" fillOpacity="0.22" />
        <path d="M18 35L21 31L25 35L29 31L33 35L38 31L42 35L46 33" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25.5 42.5C28.5 46.5 35.5 46.5 38.5 42.5Z" fill="#FFFFFF" stroke="#140404" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M16 31C16 19.5 23 13 32 13C41 13 48 19.5 48 31H16Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" />
        <path d="M16.5 27.5H47.5V31.5H16.5V27.5Z" fill="#EF4444" />
        <ellipse cx="32" cy="32" rx="26" ry="5.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.4" />
      </svg>
    );
  }

  // 7. Cyber Ronin / Samurai (Obsidian Kabuto Helmet, Gold Crescent & Glowing Visor)
  if (preset === 'samurai') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M11 54L18 35H46L53 54L45 58H19L11 54Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.4" />
        <path d="M16 36C16 23 23 16 32 16C41 16 48 23 48 36H16Z" fill="#334155" />
        <path d="M32 23C25 23 19 18 17 11C22 15 27 17 32 17C37 17 42 15 47 11C45 18 39 23 32 23Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="32" cy="21" r="2.6" fill="#EF4444" />
        <rect x="20" y="34" width="24" height="15" rx="6" fill="#0F172A" />
        <path d="M23.5 39.5L29 41.2L23.5 42.5Z" fill="#FB7185" />
        <path d="M40.5 39.5L35 41.2L40.5 42.5Z" fill="#FB7185" />
        <path d="M26 45.5H38" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 8. Night Cowl (Dark Indigo Bat Cowl, Glowing White Eyes & Gold Chest Badge)
  if (preset === 'dark-knight') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M10 64C13 51 21 47 32 47C43 47 51 51 54 64H10Z" fill="#1E293B" />
        <ellipse cx="32" cy="56" rx="7.5" ry="4" fill="#FACC15" />
        <path d="M27.5 56L30 54.2L32 56.8L34 54.2L36.5 56L34.5 57.5L32 56.2L29.5 57.5L27.5 56Z" fill="#0F172A" />
        <path d="M18 31L18.5 11L27 22Z" fill="#1E293B" />
        <path d="M46 31L45.5 11L37 22Z" fill="#1E293B" />
        <rect x="18" y="20" width="28" height="29" rx="12" fill="#1E293B" />
        <path d="M22 39H42V43C42 46.5 37.5 49 32 49C26.5 49 22 46.5 22 43V39Z" fill="#FDE6C4" />
        <path d="M28.5 44H35.5" stroke="#140404" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="22,32 29,34.5 23,35.5" fill="#FFFFFF" />
        <polygon points="42,32 35,34.5 41,35.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // 9. Cyber Bot (Clean White & Indigo Bot with Glowing Cyan Visor)
  if (preset === 'cyber-bot') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <line x1="32" y1="11" x2="32" y2="18" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="10" r="3.2" fill="#22D3EE" />
        <rect x="11" y="29" width="5" height="11" rx="2.5" fill="#6366F1" />
        <rect x="48" y="29" width="5" height="11" rx="2.5" fill="#6366F1" />
        <path d="M18 64C19 54 24 50 32 50C40 50 45 54 46 64H18Z" fill="#6366F1" />
        <rect x="15" y="18" width="34" height="30" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <rect x="19.5" y="23" width="25" height="17" rx="6" fill="#0F172A" />
        <path d="M24 31.5C24.8 29.2 27.6 29.2 28.4 31.5" stroke="#22D3EE" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M35.6 31.5C36.4 29.2 39.2 29.2 40 31.5" stroke="#22D3EE" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M29.5 35.5C30.8 36.8 33.2 36.8 34.5 35.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // 10. Astro (Space Helmet with Indigo-Gold Reflective Visor)
  if (preset === 'astro') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M14 64C16 53 23 48 32 48C41 48 48 53 50 64H14Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="23" y="48" width="18" height="5" rx="2.5" fill="#EF4444" />
        <circle cx="32" cy="31" r="19" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <rect x="11" y="26" width="4" height="10" rx="2" fill="#94A3B8" />
        <rect x="49" y="26" width="4" height="10" rx="2" fill="#94A3B8" />
        <ellipse cx="32" cy="31.5" rx="13.5" ry="11" fill="#1E1B4B" />
        <path d="M23 26.5C26 23.8 31 23.5 34.5 24.5" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
        <circle cx="39" cy="28" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="26" cy="35" r="1.2" fill="#38BDF8" />
        <circle cx="37" cy="35.5" r="1" fill="#FACC15" />
      </svg>
    );
  }

  // 11. Mecha Pilot (Retro-Anime White & Crimson Helmet with Emerald HUD)
  if (preset === 'mecha') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M13 64C15 53 22 49 32 49C42 49 49 53 51 64H13Z" fill="#EF4444" />
        <path d="M24 50L32 58L40 50" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 34C14 20 22 12 32 12C42 12 50 20 50 34C50 44 43 50 32 50C21 50 14 44 14 34Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d="M29 12.5H35V25H29V12.5Z" fill="#EF4444" />
        <path d="M17 29C22 26 42 26 47 29L44 38C39 40.5 25 40.5 20 38L17 29Z" fill="#10B981" stroke="#047857" strokeWidth="1.4" />
        <path d="M22 31.5L32 30.2L41 31.5" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" />
        <rect x="27" y="42.5" width="10" height="4" rx="2" fill="#334155" />
      </svg>
    );
  }

  // 12. Lo-Fi Cat (Charcoal Study Cat with Mint Over-Ear Studio Headphones)
  if (preset === 'lofi-cat') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M13 35C13 21 21 12 32 12C43 12 51 21 51 35" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30L17 15L29 23Z" fill="#334155" />
        <path d="M46 30L47 15L35 23Z" fill="#334155" />
        <path d="M20 26L19.5 19L25.5 23.5Z" fill="#FDA4AF" />
        <path d="M44 26L44.5 19L38.5 23.5Z" fill="#FDA4AF" />
        <ellipse cx="32" cy="36" rx="17" ry="15.5" fill="#334155" />
        <rect x="9" y="29" width="7.5" height="15" rx="3.75" fill="#34D399" stroke="#059669" strokeWidth="1.4" />
        <rect x="47.5" y="29" width="7.5" height="15" rx="3.75" fill="#34D399" stroke="#059669" strokeWidth="1.4" />
        <circle cx="25.5" cy="35" r="3.2" fill="#FACC15" />
        <circle cx="38.5" cy="35" r="3.2" fill="#FACC15" />
        <circle cx="25.5" cy="35" r="1.5" fill="#140404" />
        <circle cx="38.5" cy="35" r="1.5" fill="#140404" />
        <circle cx="26.5" cy="33.8" r="0.8" fill="#FFFFFF" />
        <circle cx="39.5" cy="33.8" r="0.8" fill="#FFFFFF" />
        <polygon points="30,39.5 34,39.5 32,41.8" fill="#FDA4AF" />
        <path d="M28.5 43.2C30 44.5 31.4 44.2 32 42.5C32.6 44.2 34 44.5 35.5 43.2" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 13. Chill Capybara (Warm Caramel, Round Gold Specs & Tiny Orange Yuzu on Head)
  if (preset === 'capybara') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="19" cy="24" r="5" fill="#925E34" />
        <circle cx="45" cy="24" r="5" fill="#925E34" />
        <circle cx="19" cy="24" r="2.6" fill="#D4A373" />
        <circle cx="45" cy="24" r="2.6" fill="#D4A373" />
        <rect x="13" y="21" width="38" height="31" rx="15" fill="#B57B4C" />
        <rect x="21" y="34" width="22" height="14" rx="7" fill="#D9A87E" />
        <circle cx="32" cy="17.5" r="5.5" fill="#FB923C" />
        <path d="M32 12C34 9.5 37 9.5 38 11.5C36 13 33.5 13 32 12Z" fill="#22C55E" />
        <ellipse cx="19" cy="40" rx="3" ry="1.8" fill="#FDA4AF" fillOpacity="0.65" />
        <ellipse cx="45" cy="40" rx="3" ry="1.8" fill="#FDA4AF" fillOpacity="0.65" />
        <circle cx="24" cy="33" r="5.2" fill="#FFFFFF" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1.8" />
        <circle cx="40" cy="33" r="5.2" fill="#FFFFFF" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1.8" />
        <line x1="29.2" y1="33" x2="34.8" y2="33" stroke="#F59E0B" strokeWidth="1.8" />
        <line x1="21.5" y1="33" x2="26.5" y2="33" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="37.5" y1="33" x2="42.5" y2="33" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M29.5 40.5H34.5M32 40.5V43.5" stroke="#5C3A21" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // 14. Chill Frog (Mint Frog with Cozy Yellow Beanie & Rosy Cheeks)
  if (preset === 'chill-frog') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="22" cy="27" r="7.5" fill="#4ADE80" />
        <circle cx="42" cy="27" r="7.5" fill="#4ADE80" />
        <ellipse cx="32" cy="39" rx="19" ry="14" fill="#4ADE80" />
        <ellipse cx="32" cy="45.5" rx="12" ry="6.5" fill="#DCFCE7" />
        <path d="M19 24C19 16 25 12 32 12C39 12 45 16 45 24H19Z" fill="#FACC15" />
        <rect x="17" y="21.5" width="30" height="5" rx="2.5" fill="#EAB308" />
        <circle cx="32" cy="11" r="2.8" fill="#FDE047" />
        <circle cx="22" cy="28" r="4.2" fill="#FFFFFF" />
        <circle cx="42" cy="28" r="4.2" fill="#FFFFFF" />
        <circle cx="22.5" cy="28" r="2.2" fill="#140404" />
        <circle cx="41.5" cy="28" r="2.2" fill="#140404" />
        <ellipse cx="19" cy="39" rx="3" ry="1.8" fill="#FDA4AF" fillOpacity="0.7" />
        <ellipse cx="45" cy="39" rx="3" ry="1.8" fill="#FDA4AF" fillOpacity="0.7" />
        <path d="M26 40.5C29 43.2 35 43.2 38 40.5" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 15. Cool Shiba (Golden Shiba Inu with Dark Shades & Crimson Bandana)
  if (preset === 'shiba') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M16 49H48L32 61L16 49Z" fill="#EF4444" />
        <path d="M16 30L15 13L27 21Z" fill="#F59E0B" />
        <path d="M48 30L49 13L37 21Z" fill="#F59E0B" />
        <path d="M18 26L17.5 17.5L24.5 22Z" fill="#FEF3C7" />
        <path d="M46 26L46.5 17.5L39.5 22Z" fill="#FEF3C7" />
        <ellipse cx="32" cy="35" rx="18" ry="16" fill="#F59E0B" />
        <path d="M15 37C18 33 25 34 32 34C39 34 46 33 49 37C48 46 41 51 32 51C23 51 16 46 15 37Z" fill="#FEF3C7" />
        <rect x="17" y="27.5" width="13" height="8" rx="3.5" fill="#0F172A" />
        <rect x="34" y="27.5" width="13" height="8" rx="3.5" fill="#0F172A" />
        <line x1="30" y1="30.5" x2="34" y2="30.5" stroke="#0F172A" strokeWidth="2.4" />
        <line x1="20" y1="30" x2="23.5" y2="33" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="37" y1="30" x2="40.5" y2="33" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
        <ellipse cx="32" cy="39.5" rx="3" ry="2.1" fill="#140404" />
        <path d="M29 43C30.5 44.5 33.5 44.5 35 43" stroke="#140404" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 16. Red Panda (Warm Russet Red Panda with Cream Markings)
  if (preset === 'red-panda') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="17" cy="22" r="6.5" fill="#C2410C" />
        <circle cx="47" cy="22" r="6.5" fill="#C2410C" />
        <circle cx="17" cy="22" r="3.8" fill="#FFF7ED" />
        <circle cx="47" cy="22" r="3.8" fill="#FFF7ED" />
        <ellipse cx="32" cy="36" rx="18.5" ry="15.5" fill="#EA580C" />
        <ellipse cx="24" cy="27.5" rx="3.2" ry="1.8" fill="#FFF7ED" />
        <ellipse cx="40" cy="27.5" rx="3.2" ry="1.8" fill="#FFF7ED" />
        <ellipse cx="19" cy="39.5" rx="5.5" ry="4" fill="#FFF7ED" />
        <ellipse cx="45" cy="39.5" rx="5.5" ry="4" fill="#FFF7ED" />
        <ellipse cx="32" cy="42.5" rx="7.5" ry="5.5" fill="#FFF7ED" />
        <path d="M24 34V40" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M40 34V40" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="33.5" r="2.8" fill="#140404" />
        <circle cx="40" cy="33.5" r="2.8" fill="#140404" />
        <circle cx="24.8" cy="32.6" r="0.9" fill="#FFFFFF" />
        <circle cx="40.8" cy="32.6" r="0.9" fill="#FFFFFF" />
        <ellipse cx="32" cy="40.5" rx="2.6" ry="1.9" fill="#140404" />
        <path d="M29.5 44C31 45.2 33 45.2 34.5 44" stroke="#140404" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 17. Mini Januda (MORA's Iconic Purple Graduation Cube Mascot)
  if (preset === 'januda') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <rect x="19" y="23" width="30" height="29" rx="7" fill="#4C1D95" />
        <rect x="15" y="25" width="30" height="29" rx="7" fill="#9D62FF" />
        <rect x="19.5" y="30" width="21" height="17" rx="4.5" fill="#140404" />
        <rect x="24.5" y="34.5" width="3.5" height="8" rx="1.75" fill="#FFFFFF" />
        <rect x="32" y="34.5" width="3.5" height="8" rx="1.75" fill="#FFFFFF" />
        <path d="M32 10L48 16.5L32 23L16 16.5L32 10Z" fill="#7C3AED" stroke="#3B0764" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="32" cy="16.5" r="1.8" fill="#FACC15" />
        <path d="M32 16.5Q43 19 46 26" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="46" cy="26.5" r="1.8" fill="#EAB308" />
      </svg>
    );
  }

  // 18. Boba Buddy (Aesthetic Milk Tea Cup with Pearls & Straw)
  if (preset === 'boba') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M35 10L39 10L36 27H32L35 10Z" fill="#F472B6" />
        <path d="M18 24H46L42.5 52C42.2 54 40.5 55.5 38.5 55.5H25.5C23.5 55.5 21.8 54 21.5 52L18 24Z" fill="#FDE6C4" stroke="#D97706" strokeWidth="1.5" />
        <path d="M19 25H45L44.2 31C40 33 36 29.5 32 31.5C28 33.5 24 29.5 19.8 31L19 25Z" fill="#FFFFFF" />
        <rect x="16" y="21.5" width="32" height="4.5" rx="2.25" fill="#F59E0B" />
        <circle cx="26" cy="50" r="2.6" fill="#3B2314" />
        <circle cx="32" cy="51" r="2.6" fill="#3B2314" />
        <circle cx="38" cy="50" r="2.6" fill="#3B2314" />
        <circle cx="29" cy="46" r="2.3" fill="#3B2314" />
        <circle cx="35.5" cy="46" r="2.3" fill="#3B2314" />
        <circle cx="26.5" cy="38" r="2" fill="#140404" />
        <circle cx="37.5" cy="38" r="2" fill="#140404" />
        <path d="M29.8 40.2C31 41.5 33 41.5 34.2 40.2" stroke="#140404" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 19. Pixel Alien (Cozy Emerald Alien with Antennae & Cool Shades)
  if (preset === 'pixel-alien') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path d="M24 20L19 12" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 20L45 12" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="18.5" cy="11.5" r="3" fill="#86EFAC" />
        <circle cx="45.5" cy="11.5" r="3" fill="#86EFAC" />
        <path d="M17 64C19 54 24 50 32 50C40 50 45 54 47 64H17Z" fill="#7C3AED" />
        <path d="M15 33C15 22 22.5 16 32 16C41.5 16 49 22 49 33C49 43 41.5 51 32 51C22.5 51 15 43 15 33Z" fill="#22C55E" />
        <rect x="18" y="28" width="12.5" height="8" rx="2" fill="#0F172A" />
        <rect x="33.5" y="28" width="12.5" height="8" rx="2" fill="#0F172A" />
        <rect x="30.5" y="30" width="3" height="2.5" fill="#0F172A" />
        <rect x="20.5" y="30" width="3" height="2.5" fill="#FFFFFF" />
        <rect x="36" y="30" width="3" height="2.5" fill="#FFFFFF" />
        <path d="M28 42.5C30.2 44.5 33.8 44.5 36 42.5" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 20. 2 AM Ghost (Cozy Glowing Ghost with Coral Glasses & Steaming Coffee Mug)
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
      <circle cx="32" cy="34" r="22" fill="#A78BFA" fillOpacity="0.16" />
      <path
        d="M16 53V31C16 20.5 23.2 13 32 13C40.8 13 48 20.5 48 31V53L43 49L37.5 53L32 49L26.5 53L21 49L16 53Z"
        fill="#FFFFFF"
        stroke="#DDD6FE"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <ellipse cx="21.5" cy="35.5" rx="2.6" ry="1.5" fill="#F9A8D4" fillOpacity="0.7" />
      <ellipse cx="42.5" cy="35.5" rx="2.6" ry="1.5" fill="#F9A8D4" fillOpacity="0.7" />
      <circle cx="25.5" cy="30" r="5" fill="#FFF1EE" stroke="#F43F5E" strokeWidth="2" />
      <circle cx="38.5" cy="30" r="5" fill="#FFF1EE" stroke="#F43F5E" strokeWidth="2" />
      <line x1="30.5" y1="30" x2="33.5" y2="30" stroke="#F43F5E" strokeWidth="2" />
      <circle cx="25.5" cy="30" r="1.8" fill="#140404" />
      <circle cx="38.5" cy="30" r="1.8" fill="#140404" />
      <rect x="26" y="38.5" width="11" height="9" rx="2.2" fill="#F59E0B" />
      <path d="M37 40.5H39.2C40.4 40.5 41 41.4 41 42.6C41 43.8 40.4 44.7 39.2 44.7H37" stroke="#D97706" strokeWidth="1.7" />
      <path d="M29.5 36C29.5 34.8 30.5 34.8 30.5 33.8M33 36C33 34.8 34 34.8 34 33.8" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
};

const StudentAvatar: React.FC<StudentAvatarProps> = ({
  preset,
  legacy,
  bgColor,
  photoUrl,
  size = 'md'
}) => {
  const dims =
    size === 'lg'
      ? 'w-16 h-16'
      : size === 'sm'
      ? 'w-10 h-10'
      : 'w-12 h-12';

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt="Profile avatar"
        className={`${dims} rounded-full object-cover border border-[rgba(0,0,0,0.1)] flex-shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${dims} rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 border border-[rgba(0,0,0,0.08)] transition-colors`}
      style={{ backgroundColor: bgColor }}
    >
      {preset ? <BuiltInAvatarGlyph preset={preset} /> : legacy}
    </div>
  );
};

const MoraShieldLogo: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 flex-shrink-0" fill="none">
    <path
      d="M18 3L29 8.5V19.5C29 26.2 24.1 31.4 18 33C11.9 31.4 7 26.2 7 19.5V8.5L18 3Z"
      fill="#140404"
    />
    <path
      d="M12.5 13.5V23.5M18 11V25M23.5 13.5V23.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M12.5 14L18 19L23.5 14"
      stroke="#2ac852"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GoogleLogoSVG: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.86c2.26-2.08 3.58-5.15 3.58-8.64z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.86-3c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.63H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l3.99-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l3.99 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const SecurityKeyIllustration: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none">
    <circle cx="24" cy="24" r="18" fill="#DBEAFE" fillOpacity="0.65" />
    <path
      d="M24 10L34 14.5V23C34 29.2 29.8 34.1 24 36C18.2 34.1 14 29.2 14 23V14.5L24 10Z"
      fill="#FFFFFF"
      stroke="#140404"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M20 23.2L22.8 26L28.5 20"
      stroke="#2ac852"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GoalTargetIllustration: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none">
    <circle cx="24" cy="24" r="18" fill="#EAFAEE" />
    <circle cx="24" cy="24" r="12" fill="#FFFFFF" stroke="#2ac852" strokeWidth="2.2" />
    <circle cx="24" cy="24" r="5" fill="#2ac852" />
    <path d="M31 17L40 8M40 8H34M40 8V14" stroke="#140404" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BellSparkIllustration: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none">
    <circle cx="24" cy="24" r="18" fill="#FFFCF4" />
    <path
      d="M24 12C19.5 12 16 15.6 16 20.2V26.5L13.5 30H34.5L32 26.5V20.2C32 15.6 28.5 12 24 12Z"
      fill="#F9D25C"
      stroke="#140404"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M21 33C21.6 34.4 22.7 35.2 24 35.2C25.3 35.2 26.4 34.4 27 33" stroke="#140404" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="35" cy="14" r="3" fill="#2ac852" />
  </svg>
);

const SmartPracticePrismIllustration: React.FC = () => (
  <svg viewBox="0 0 56 56" width="52" height="52" className="flex-shrink-0" fill="none">
    <defs>
      <linearGradient id="moraPrismMain" x1="6" y1="8" x2="50" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7491FF" />
        <stop offset="48%" stopColor="#D98BFF" />
        <stop offset="76%" stopColor="#FF90E0" />
        <stop offset="100%" stopColor="#F9D25C" />
      </linearGradient>
      <linearGradient id="moraPrismSoft" x1="8" y1="10" x2="48" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7491FF" stopOpacity="0.16" />
        <stop offset="55%" stopColor="#FF90E0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#F9D25C" stopOpacity="0.22" />
      </linearGradient>
    </defs>
    <circle cx="28" cy="28" r="22" fill="url(#moraPrismSoft)" />
    <path
      d="M28 11L42 19V37L28 45L14 37V19L28 11Z"
      fill="#FFFFFF"
      stroke="url(#moraPrismMain)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M28 18L36 28L28 38L20 28L28 18Z" fill="url(#moraPrismMain)" />
    <path d="M28 22.5L32 28L28 33.5L24 28L28 22.5Z" fill="#FFFFFF" fillOpacity="0.88" />
    <path d="M46 11L47 13.5L49.5 14.5L47 15.5L46 18L45 15.5L42.5 14.5L45 13.5L46 11Z" fill="#F9D25C" />
    <circle cx="11" cy="40" r="2.2" fill="#7491FF" />
  </svg>
);

// ============================================================================
// 3. REUSABLE SETTING TOGGLE ROW
// ============================================================================

interface SettingToggleRowProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

const SettingToggleRow: React.FC<SettingToggleRowProps> = ({
  icon,
  title,
  description,
  checked,
  onChange
}) => (
  <div className="py-4 flex items-center justify-between gap-4">
    <div className="flex items-start gap-3 min-w-0">
      {icon ? (
        <div className="w-8 h-8 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.06)] flex items-center justify-center flex-shrink-0 mt-0.5">
          {icon}
        </div>
      ) : null}
      <div className="min-w-0">
        <div className="text-sm font-medium text-[#140404]">{title}</div>
        <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">{description}</p>
      </div>
    </div>

    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors cursor-pointer ${
        checked ? 'bg-[#2ac852]' : 'bg-[rgba(0,0,0,0.14)]'
      }`}
    >
      <span
        className="inline-block rounded-full bg-white shadow-xs transition-transform duration-200"
        style={{
          width: '18px',
          height: '18px',
          transform: checked ? 'translateX(23px)' : 'translateX(3px)'
        }}
      />
    </button>
  </div>
);

// ============================================================================
// 4. MAIN STANDALONE SETTINGS COMPONENT
// ============================================================================

export const MoraSettings: React.FC<MoraSettingsProps> = ({
  initialSettings,
  googleEmail,
  legacyAvatar,
  onBack,
  onSignOut,
  onSaveProfile,
  onSetBatch,
  onUploadAvatar,
  onSaveAvatar,
  onChangePassword,
  onGoogle,
  onClearFlags,
  onExport
}) => {
  const [activeSection, setActiveSection] = useState<SettingsSectionId>('account');
  const [settings, setSettings] = useState<MoraSettingsState>({
    ...initialSettings,
    dailyGoal: null,
    smartFocus: null,
    dailyReminder: false,
    reminderTime: '20:00',
    streakProtectionAlert: false
  });

  // Password change sub-panel state
  const [showPasswordForm, setShowPasswordForm] = useState<boolean>(false);
  const [currentPwd, setCurrentPwd] = useState<string>('');
  const [newPwd, setNewPwd] = useState<string>('');
  const [showPwdChars, setShowPwdChars] = useState<boolean>(false);
  const [pwdError, setPwdError] = useState<string | null>(null);

  // Destructive confirmation modal state
  const [confirmDialog, setConfirmDialog] = useState<
    null | 'clear-flags' | 'reset-progress' | 'delete-account'
  >(null);

  // Avatar customization popup modal state
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [avatarCategory, setAvatarCategory] = useState<AvatarCategory>('all');

  const [toast, setToast] = useState<{ message: string; error: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const modal = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const modalOpen = showAvatarModal || Boolean(confirmDialog);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => {
    if (modalOpen) modal.current?.focus({ preventScroll:true });
    else returnFocus.current?.focus({ preventScroll:true });
  }, [modalOpen]);

  function openAvatar(event: React.MouseEvent<HTMLButtonElement>) {
    returnFocus.current = event.currentTarget;
    setShowAvatarModal(true);
  }

  function closeAvatar() {
    if (pending.current) return;
    const { avatarPreset, avatarBg, avatarPhotoUrl } = initialSettings;
    setSettings(previous => ({ ...previous, avatarPreset, avatarBg, avatarPhotoUrl }));
    setShowAvatarModal(false);
  }

  function openConfirmation(event: React.MouseEvent<HTMLButtonElement>, action: NonNullable<typeof confirmDialog>) {
    returnFocus.current = event.currentTarget;
    setConfirmDialog(action);
  }

  function closeConfirmation() {
    if (!pending.current) setConfirmDialog(null);
  }

  function modalKeys(event: React.KeyboardEvent, close: () => void) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function showToast(message: string, error = false) {
    clearTimeout(toastTimer.current);
    setToast({ message, error });
    toastTimer.current = setTimeout(() => setToast(null), error ? 6000 : 3200);
  }

  async function run(work: () => Promise<void>, report = (message: string) => showToast(message, true)) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    try { await work(); }
    catch (error) { report(error instanceof Error ? error.message : 'Could not complete this action. Try again.'); }
    finally {
      pending.current = false;
      setBusy(false);
    }
  }

  const updateSetting = <K extends keyof MoraSettingsState>(
    key: K,
    value: MoraSettingsState[K]
  ) => {
    if (pending.current) return;
    if (key === 'batch') {
      if (!value || value === settings.batch) return;
      void run(async () => {
        const batch = await onSetBatch(value as BatchOption);
        setSettings(previous => ({ ...previous, batch }));
        showToast(`Intake batch set to ${batch}.`);
      });
    } else if (key === 'avatarBg' || key === 'avatarPhotoUrl') {
      setSettings(previous => ({ ...previous, [key]: value }));
    } else {
      const message = key === 'semester' ? 'Manage semester enrollment from My Modules.'
        : key === 'dailyGoal' ? 'Daily question goals are unavailable.'
        : key === 'smartFocus' ? 'Custom Smart Practice modes are unavailable.'
        : 'Scheduled study reminders are unavailable.';
      showToast(message, true);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const name = settings.displayName.trim();
    if (name.length < 2 || name.length > 80) {
      showToast('Enter a display name between 2 and 80 characters.', true);
      return;
    }
    void run(async () => {
      const message = await onSaveProfile(name, settings.email.trim());
      setSettings(previous => ({ ...previous, displayName: name }));
      showToast(message);
    });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    if (!input.files?.length) return;
    void run(async () => {
      try {
        const avatarPhotoUrl = await onUploadAvatar(input);
        setSettings(previous => ({ ...previous, avatarPhotoUrl }));
        showToast('Profile picture updated.');
      } finally { input.value = ''; }
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError(null);
    if (!currentPwd) {
      setPwdError('Enter your current password.');
      return;
    }
    if (newPwd.length < 6) {
      setPwdError('New password must be at least 6 characters.');
      return;
    }
    void run(async () => {
      await onChangePassword(currentPwd, newPwd);
      setCurrentPwd('');
      setNewPwd('');
      setShowPasswordForm(false);
      showToast('Password updated successfully.');
    }, setPwdError);
  };

  const handleConfirmAction = () => {
    if (confirmDialog !== 'clear-flags') {
      showToast(confirmDialog === 'delete-account' ? 'Account deletion is unavailable here.' : 'Semester-wide progress reset is unavailable.', true);
      setConfirmDialog(null);
      return;
    }
    void run(async () => {
      await onClearFlags();
      setConfirmDialog(null);
      showToast('Flagged questions cleared.');
    });
  };

  const navItems: {
    id: SettingsSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'quiz', label: 'Quiz & Study', icon: Sliders },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'data', label: 'Data & Reset', icon: Database }
  ];
  const ToastMark = toast?.error ? AlertTriangle : Check;

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#140404] antialiased selection:bg-[#EAFAEE] selection:text-[#009B2B]"
      style={{
        fontFamily:
          '"Mora Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `
        }}
      />

      {/* Light-mode feedback toast */}
      {toast ? (
        <div role={toast.error ? 'alert' : 'status'} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pl-2 pr-4 py-2 rounded-[54px] bg-white text-[#140404] text-xs font-medium shadow-[0_8px_24px_rgba(20,4,4,0.08)] border-[1.5px] border-[#2ac852]/35 flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-[#EAFAEE] text-[#009B2B] flex items-center justify-center flex-shrink-0">
            <ToastMark className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{toast.message}</span>
        </div>
      ) : null}

      {/* Top Sticky Header */}
      <header inert={modalOpen} className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-[1060px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="w-9 h-9 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center text-[#140404] transition-colors cursor-pointer"
                aria-label="Back"
                title="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : null}
            <div className="flex items-center gap-2.5">
              <MoraShieldLogo />
              <span className="font-serif text-xl font-bold tracking-tight text-[#140404]">
                MORA
              </span>
              <span className="text-[rgba(0,0,0,0.22)]">/</span>
              <span role="heading" aria-level={1} className="text-sm font-medium text-[rgba(0,0,0,0.6)]">Settings</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void run(onSignOut)}
            disabled={busy}
            className="px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-[rgba(0,0,0,0.55)]" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      {/* Main Two-Column Brilliant-Style Settings Layout */}
      <main inert={modalOpen} className="max-w-[1060px] mx-auto px-6 pt-8 pb-28">
        {/* Mobile Horizontal Section Switcher */}
        <div role="navigation" aria-label="Settings sections" className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-[rgba(0,0,0,0.08)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-[54px] text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#140404] text-white'
                    : 'bg-[#F8F8F8] text-[rgba(0,0,0,0.62)] hover:text-[#140404]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* LEFT STICKY SIDEBAR NAVIGATION */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
            <nav className="space-y-1" aria-label="Settings sections">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center gap-3 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F8F8F8] text-[#140404] border border-[rgba(0,0,0,0.08)]'
                        : 'text-[rgba(0,0,0,0.6)] hover:bg-[#FAFAFA] hover:text-[#140404] border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        active
                          ? 'bg-[#140404] text-white'
                          : 'bg-[#F4F4F4] text-[rgba(0,0,0,0.55)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium leading-tight truncate">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Compact Student Summary Card */}
            <div className="mt-6 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] p-4">
              <div className="flex items-center gap-3">
                <StudentAvatar
                  preset={settings.avatarPreset}
                  legacy={legacyAvatar}
                  bgColor={settings.avatarBg}
                  photoUrl={settings.avatarPhotoUrl}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#140404] truncate">
                    {settings.displayName}
                  </div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.5)] truncate">
                    {[settings.batch, settings.semester].filter(Boolean).join(' · ')}
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between text-[11px]">
                <span className="text-[rgba(0,0,0,0.5)]">Daily target</span>
                <span className="font-medium text-[#009B2B] tabular-nums">
                  {settings.dailyGoal === null ? 'Unavailable' : `${settings.dailyGoal} Qs / day`}
                </span>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT PANEL */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* ===========================================================
                SECTION 1: ACCOUNT & PROFILE
            =========================================================== */}
            {activeSection === 'account' ? (
              <div className="space-y-6">
                {/* Profile Details Card */}
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(0,0,0,0.06)]">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={openAvatar}
                        title="Change avatar"
                        className="rounded-full p-[2.5px] flex-shrink-0 cursor-pointer hover:scale-[1.03] transition-transform"
                        style={{
                          background: 'linear-gradient(135deg, #2ac852 0%, #F9D25C 100%)'
                        }}
                      >
                        <div className="rounded-full bg-white p-[2px]">
                          <StudentAvatar
                            preset={settings.avatarPreset}
                            legacy={legacyAvatar}
                            bgColor={settings.avatarBg}
                            photoUrl={settings.avatarPhotoUrl}
                            size="lg"
                          />
                        </div>
                      </button>
                      <div>
                        <h2 className="text-base font-medium text-[#140404]">
                          Student profile
                        </h2>
                        <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                          Name, avatar, and University of Moratuwa cohort details
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openAvatar}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[#140404] hover:text-white border border-[rgba(0,0,0,0.09)] text-xs font-medium text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Change avatar
                    </button>
                  </div>

                  {/* Display Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                        Display name
                      </label>
                      <input
                        type="text"
                        aria-label="Display name"
                        maxLength={80}
                        value={settings.displayName}
                        onChange={(e) =>
                          setSettings((prev) => ({ ...prev, displayName: e.target.value }))
                        }
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm text-[#140404] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[rgba(0,0,0,0.65)] mb-1.5">
                        Email address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[rgba(0,0,0,0.35)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          aria-label="Email address"
                          required
                          value={settings.email}
                          onChange={(e) =>
                            setSettings((prev) => ({ ...prev, email: e.target.value }))
                          }
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm text-[#140404] transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Side-by-Side Intake Batch & Current Semester Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="mora-batch-select"
                          className="block text-xs font-medium text-[rgba(0,0,0,0.65)]"
                        >
                          Intake batch
                        </label>
                        <span className="text-[11px] text-[rgba(0,0,0,0.42)]">
                          Batch cohort
                        </span>
                      </div>
                      <div className="relative">
                        <select
                          id="mora-batch-select"
                          value={settings.batch}
                          onChange={(e) =>
                            updateSetting(
                              'batch',
                              e.target.value as BatchOption
                            )
                          }
                          className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm font-medium text-[#140404] transition-all cursor-pointer"
                        >
                          <option value="" disabled>Select batch</option>
                          {(['Batch 24', 'Batch 23', 'Batch 22', 'Batch 21'] as BatchOption[]).map(
                            (b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            )
                          )}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[rgba(0,0,0,0.45)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="mora-semester-select"
                          className="block text-xs font-medium text-[rgba(0,0,0,0.65)]"
                        >
                          Current semester
                        </label>
                        <span className="text-[11px] text-[rgba(0,0,0,0.42)]">
                          Default modules
                        </span>
                      </div>
                      <div className="relative">
                        <select
                          id="mora-semester-select"
                          value={settings.semester}
                          onChange={(e) =>
                            updateSetting(
                              'semester',
                              e.target.value as SemesterOption
                            )
                          }
                          className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-2xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.08)] focus:border-[#15B441] focus:ring-2 focus:ring-[#2ac852]/15 focus:bg-white focus:outline-none text-sm font-medium text-[#140404] transition-all cursor-pointer"
                        >
                          <option value="" disabled>Select semester</option>
                          {/^Semester [5-8]$/.test(settings.semester) && <option>{settings.semester}</option>}
                          {(
                            ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'] as SemesterOption[]
                          ).map((sem) => (
                            <option key={sem} value={sem}>
                              {sem}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[rgba(0,0,0,0.45)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium transition-opacity cursor-pointer"
                    >
                      Save changes
                    </button>
                  </div>
                </form>

                {/* Connected Accounts & Password Card */}
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                  <div className="pb-5 flex items-center gap-3.5">
                    <SecurityKeyIllustration />
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">
                        Sign-in &amp; security
                      </h2>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Manage your linked Google login and account password
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center">
                        <GoogleLogoSVG />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#140404]">Google account</div>
                        <div className="text-xs text-[rgba(0,0,0,0.5)]">
                          {settings.googleConnected
                            ? googleEmail ? `Connected as ${googleEmail}` : 'Connected'
                            : 'Not connected'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void run(async () => {
                        const googleConnected = await onGoogle();
                        if (googleConnected !== null) {
                          setSettings(previous => ({ ...previous, googleConnected }));
                          showToast('Google account disconnected.');
                        }
                      })}
                      className={`self-start sm:self-center px-4 py-1.5 rounded-[54px] text-xs font-medium border transition-colors cursor-pointer ${
                        settings.googleConnected
                          ? 'bg-white border-[rgba(0,0,0,0.12)] text-[#140404] hover:border-[#140404]'
                          : 'bg-[#140404] border-[#140404] text-white hover:opacity-90'
                      }`}
                    >
                      {settings.googleConnected ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>

                  <div className="pt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#F8F8F8] border border-[rgba(0,0,0,0.07)] flex items-center justify-center text-[rgba(0,0,0,0.55)]">
                          <Lock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#140404]">Password</div>
                          <div className="text-xs text-[rgba(0,0,0,0.5)]">
                            Change your sign-in password
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (busy) return;
                          setShowPasswordForm((prev) => !prev);
                          setCurrentPwd('');
                          setNewPwd('');
                          setPwdError(null);
                        }}
                        className="self-start sm:self-center px-4 py-1.5 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer"
                      >
                        {showPasswordForm ? 'Cancel' : 'Change password'}
                      </button>
                    </div>

                    {showPasswordForm ? (
                      <form
                        onSubmit={handlePasswordSubmit}
                        className="mt-4 p-4 rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] space-y-3"
                      >
                        {pwdError ? (
                          <div className="text-xs text-[#C43939] bg-[#FFF1EE] border border-[#E55F45]/25 px-3 py-2 rounded-xl">
                            {pwdError}
                          </div>
                        ) : null}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type={showPwdChars ? 'text' : 'password'}
                            value={currentPwd}
                            onChange={(e) => setCurrentPwd(e.target.value)}
                            placeholder="Current password"
                            autoComplete="current-password"
                            className="px-3.5 py-2.5 rounded-xl bg-white border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:outline-none text-xs text-[#140404]"
                          />
                          <div className="relative">
                            <input
                              type={showPwdChars ? 'text' : 'password'}
                              value={newPwd}
                              onChange={(e) => setNewPwd(e.target.value)}
                              placeholder="New password (min 6 chars)"
                              autoComplete="new-password"
                              className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-white border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:outline-none text-xs text-[#140404]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPwdChars((p) => !p)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.4)] hover:text-[#140404] cursor-pointer"
                            >
                              {showPwdChars ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={busy}
                            className="px-5 py-2 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
                          >
                            Update password
                          </button>
                        </div>
                      </form>
                    ) : null}
                  </div>
                </section>
              </div>
            ) : null}

            {/* ===========================================================
                SECTION 2: QUIZ & STUDY PREFERENCES (Daily Goal + Smart Practice)
            =========================================================== */}
            {activeSection === 'quiz' ? (
              <div className="space-y-6">
                {/* Daily Question Goal Card */}
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <GoalTargetIllustration />
                      <div>
                        <h2 className="text-base font-medium text-[#140404]">Daily question goal</h2>
                        <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                          Choose a pace that keeps your streak alive without burning out
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-[54px] bg-[#EAFAEE] border border-[#D4F5DD] text-[11px] font-semibold text-[#009B2B] tabular-nums whitespace-nowrap">
                      {settings.dailyGoal === null ? 'Unavailable' : `${settings.dailyGoal} Qs / day`}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { val: 10, label: 'Casual', mins: '~10 min' },
                      { val: 25, label: 'Steady', mins: '~25 min' },
                      { val: 40, label: 'Focused', mins: '~40 min' },
                      { val: 60, label: 'Exam prep', mins: '~60 min' }
                    ].map((goal) => {
                      const active = settings.dailyGoal === goal.val;
                      return (
                        <button
                          key={goal.val}
                          type="button"
                          onClick={() =>
                            updateSetting(
                              'dailyGoal',
                              goal.val
                            )
                          }
                          className={`p-3.5 rounded-2xl border-[1.5px] text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#EAFAEE]/70 border-[#2ac852]'
                              : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[#140404]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base font-semibold text-[#140404] tabular-nums">
                              {goal.val} Qs
                            </span>
                            {active ? (
                              <span className="w-4 h-4 rounded-full bg-[#2ac852] text-white flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                            ) : null}
                          </div>
                          <div className="text-xs font-medium text-[#140404]/75 mt-1">
                            {goal.label}
                          </div>
                          <div className="text-[11px] text-[rgba(0,0,0,0.45)]">{goal.mins}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Smart Practice Prioritization Card (Subtle Iridescent Brilliant Palette) */}
                <section
                  className="rounded-[24px] border border-[rgba(116,145,255,0.2)] p-6 sm:p-7 space-y-5 overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 46%, rgba(116,145,255,0.07) 72%, rgba(255,144,224,0.07) 86%, rgba(249,210,92,0.12) 100%)'
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B7BFF] mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Smart Practice Engine</span>
                      </div>
                      <h2 className="text-lg font-medium tracking-[-0.3px] text-[#140404]">
                        Personalize{' '}
                        <span
                          className="bg-clip-text text-transparent font-semibold"
                          style={{
                            backgroundImage:
                              'linear-gradient(90deg, #6382FF 0%, #C97BFF 52%, #FF82C4 82%, #E5A910 100%)'
                          }}
                        >
                          Smart Practice
                        </span>{' '}
                        prioritization
                      </h2>
                      <p className="text-xs text-[rgba(0,0,0,0.55)] mt-1 leading-relaxed max-w-xl">
                        Decide how MORA ranks your weak topics and selects questions when you launch a Smart Practice session.
                      </p>
                    </div>
                    <SmartPracticePrismIllustration />
                  </div>

                  <div className="space-y-3">
                    {(
                      [
                        {
                          id: 'weak-areas',
                          title: 'Weakest topics first',
                          badge: 'Recommended',
                          icon: Target,
                          accent: '#E11D6D',
                          softBg: '#FFF5F9',
                          borderHex: '#F472B6',
                          badgeBg: '#FCE7F3',
                          badgeText: '#BE185D',
                          summary:
                            'Focuses directly on units with your lowest accuracy and most recent misses.',
                          detail:
                            'Best for closing gaps quickly — about 80% of questions come from High Priority weak areas for the fastest score gain.',
                          primaryPct: 80,
                          primaryLabel: '80% Weak areas',
                          secondaryColor: '#FBCFE8',
                          secondaryLabel: '20% Mixed review'
                        },
                        {
                          id: 'balanced',
                          title: 'Balanced mix',
                          badge: 'Retention',
                          icon: Layers,
                          accent: '#4F6BFF',
                          softBg: '#F4F7FF',
                          borderHex: '#7491FF',
                          badgeBg: '#E0E7FF',
                          badgeText: '#4338CA',
                          summary:
                            'Blends weak-area repair with quick refreshers from older mastered topics.',
                          detail:
                            '60% weak topics + 40% cooling mastered topics so you build new strengths without forgetting earlier Semester 1 units.',
                          primaryPct: 60,
                          primaryLabel: '60% Weak areas',
                          secondaryColor: '#C7D2FE',
                          secondaryLabel: '40% Cooling topics'
                        },
                        {
                          id: 'past-papers',
                          title: 'Past-paper heavy',
                          badge: 'Exam Prep',
                          icon: FileText,
                          accent: '#C27803',
                          softBg: '#FFFBEB',
                          borderHex: '#F59E0B',
                          badgeBg: '#FEF3C7',
                          badgeText: '#B45309',
                          summary:
                            'Prioritizes high-frequency UoM past paper patterns and multi-step exam questions.',
                          detail:
                            'Ideal 2–3 weeks before finals — emphasizes real Batch 21–24 exam items from your weaker modules.',
                          primaryPct: 75,
                          primaryLabel: '75% Past papers',
                          secondaryColor: '#FDE68A',
                          secondaryLabel: '25% Core drills'
                        }
                      ] as const
                    ).map((opt) => {
                      const active = settings.smartFocus === opt.id;
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateSetting(
                              'smartFocus',
                              opt.id
                            )
                          }
                          style={{
                            borderColor: active ? opt.borderHex : 'rgba(0,0,0,0.08)',
                            backgroundColor: active ? opt.softBg : '#FFFFFF'
                          }}
                          className="w-full text-left p-4 sm:p-5 rounded-[18px] border-[1.5px] transition-all cursor-pointer flex items-start gap-3.5 hover:border-[rgba(0,0,0,0.2)]"
                        >
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors"
                            style={{
                              backgroundColor: active ? opt.accent : opt.softBg,
                              color: active ? '#FFFFFF' : opt.accent
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium text-[#140404]">
                                  {opt.title}
                                </span>
                                <span
                                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-[54px]"
                                  style={{
                                    backgroundColor: opt.badgeBg,
                                    color: opt.badgeText
                                  }}
                                >
                                  {opt.badge}
                                </span>
                              </div>
                              {active ? (
                                <span
                                  className="w-5 h-5 rounded-full text-white flex items-center justify-center flex-shrink-0"
                                  style={{ backgroundColor: opt.accent }}
                                >
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                              ) : null}
                            </div>

                            <p className="text-xs font-medium text-[#140404]/75 mt-1 leading-relaxed">
                              {opt.summary}
                            </p>
                            <p className="text-xs text-[rgba(0,0,0,0.52)] mt-1 leading-relaxed">
                              {opt.detail}
                            </p>

                            {/* Distinct Visual Question Mix Bar */}
                            <div className="mt-3 pt-2.5 border-t border-[rgba(0,0,0,0.05)]">
                              <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-[#F4F4F4]">
                                <div
                                  style={{
                                    width: `${opt.primaryPct}%`,
                                    backgroundColor: opt.accent
                                  }}
                                  className="h-full"
                                />
                                <div
                                  style={{
                                    width: `${100 - opt.primaryPct}%`,
                                    backgroundColor: opt.secondaryColor
                                  }}
                                  className="h-full"
                                />
                              </div>
                              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-medium text-[rgba(0,0,0,0.55)]">
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: opt.accent }}
                                  />
                                  {opt.primaryLabel}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: opt.secondaryColor }}
                                  />
                                  {opt.secondaryLabel}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : null}

            {/* ===========================================================
                SECTION 3: NOTIFICATIONS (Simplified)
            =========================================================== */}
            {activeSection === 'notifications' ? (
              <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                <div className="pb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <BellSparkIllustration />
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">Study reminders</h2>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Gentle nudges to keep your daily streak on track
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <SettingToggleRow
                    icon={<Bell className="w-4 h-4 text-[#D7A613]" />}
                    title="Daily practice reminder"
                    description="Get a quick reminder if you haven't reached your daily question target yet."
                    checked={settings.dailyReminder}
                    onChange={(next) =>
                      updateSetting(
                        'dailyReminder',
                        next
                      )
                    }
                  />

                  {settings.dailyReminder ? (
                    <div className="pb-4 pl-11 flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="mora-reminder-time"
                        className="text-xs text-[rgba(0,0,0,0.55)]"
                      >
                        Reminder time
                      </label>
                      <input
                        id="mora-reminder-time"
                        type="time"
                        value={settings.reminderTime}
                        onChange={(e) =>
                          updateSetting(
                            'reminderTime',
                            e.target.value
                          )
                        }
                        className="px-3.5 py-1.5 rounded-[54px] bg-[#F8F8F8] border border-[rgba(0,0,0,0.1)] focus:border-[#15B441] focus:bg-white focus:outline-none text-xs font-medium text-[#140404] tabular-nums cursor-pointer"
                      />
                    </div>
                  ) : null}
                </div>

                <SettingToggleRow
                  icon={<Zap className="w-4 h-4 text-[#009B2B]" />}
                  title="Streak protection alert"
                  description="Send an evening heads-up when your active streak is at risk of resetting at midnight."
                  checked={settings.streakProtectionAlert}
                  onChange={(next) =>
                    updateSetting(
                      'streakProtectionAlert',
                      next
                    )
                  }
                />
              </section>
            ) : null}

            {/* ===========================================================
                SECTION 4: DATA & DANGER ZONE
            =========================================================== */}
            {activeSection === 'data' ? (
              <div className="space-y-6">
                <section className="bg-white rounded-[24px] border border-[rgba(0,0,0,0.08)] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAFAEE] text-[#009B2B] flex items-center justify-center flex-shrink-0">
                      <Download className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-[#140404]">Export study data</h2>
                      <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5 leading-relaxed">
                        Download a JSON recovery copy of study progress waiting to sync on this device.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onExport}
                    disabled={busy}
                    className="self-start sm:self-center px-5 py-2 rounded-[54px] border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Download JSON
                  </button>
                </section>

                <section className="bg-white rounded-[24px] border border-[#E55F45]/30 p-6 sm:p-7 divide-y divide-[rgba(0,0,0,0.06)]">
                  <div className="pb-4">
                    <h2 className="text-base font-medium text-[#C43939]">Danger zone</h2>
                    <p className="text-xs text-[rgba(0,0,0,0.52)] mt-0.5">
                      Reset study records or permanently remove your MORA account
                    </p>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Clear all flagged questions
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Empties your Review Next flagged queue without touching accuracy stats.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'clear-flags')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[#FFF1EE] hover:text-[#C43939] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear flags</span>
                    </button>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#140404]">
                        Reset {settings.semester} progress
                      </div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Clears module mastery bars and Smart Practice rankings for this semester.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'reset-progress')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#FFF1EE] hover:bg-[#E55F45] hover:text-white text-xs font-medium text-[#C43939] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset progress</span>
                    </button>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-[#C43939]">Delete account</div>
                      <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                        Permanently delete your profile, saved attempts, and preferences.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={event => openConfirmation(event, 'delete-account')}
                      className="self-start sm:self-center px-4 py-2 rounded-[54px] bg-[#C43939] hover:opacity-90 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete account</span>
                    </button>
                  </div>
                </section>
              </div>
            ) : null}
          </div>
        </div>
      </main>

      {/* Avatar Customization Popup Modal */}
      {showAvatarModal ? (
        <div
          onClick={closeAvatar}
          className="fixed inset-0 z-50 bg-[#140404]/30 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            ref={modal}
            role="dialog"
            aria-modal="true"
            aria-label="Customize avatar"
            tabIndex={-1}
            onKeyDown={event => modalKeys(event, closeAvatar)}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-medium text-[#140404]">Customize avatar</h3>
                <p className="text-xs text-[rgba(0,0,0,0.5)] mt-0.5">
                  Pick a colorful character or upload a profile picture
                </p>
              </div>
              <button
                type="button"
                onClick={closeAvatar}
                aria-label="Close avatar picker"
                className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Preview + Photo Upload */}
            <div className="rounded-2xl bg-[#FAFAFA] border border-[rgba(0,0,0,0.07)] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="rounded-full p-[2.5px] flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #2ac852 0%, #F9D25C 100%)'
                  }}
                >
                  <div className="rounded-full bg-white p-[2px]">
                    <StudentAvatar
                      preset={settings.avatarPreset}
                      legacy={legacyAvatar}
                      bgColor={settings.avatarBg}
                      photoUrl={settings.avatarPhotoUrl}
                      size="lg"
                    />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#140404]">Live preview</div>
                  <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                    {settings.avatarPhotoUrl ? 'Custom photo' : 'Built-in character'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <label className="px-3.5 py-2 rounded-[54px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#140404] text-xs font-medium text-[#140404] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5 text-[rgba(0,0,0,0.55)]" />
                  <span>{settings.avatarPhotoUrl ? 'Replace photo' : 'Upload photo'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
                {settings.avatarPhotoUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateSetting('avatarPhotoUrl', null)
                    }
                    className="text-[11px] font-medium text-[rgba(0,0,0,0.48)] hover:text-[#C43939] transition-colors cursor-pointer"
                  >
                    Remove photo
                  </button>
                ) : (
                  <span className="text-[10.5px] text-[rgba(0,0,0,0.42)]">PNG/JPG &middot; Max 2 MB</span>
                )}
              </div>
            </div>

            {/* Built-in Avatar Presets (20 Colorful Flat-Vector Characters with Category Filter) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="block text-xs font-medium text-[rgba(0,0,0,0.65)]">
                  Choose a character ({AVATAR_CATALOG.length})
                </span>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'anime', label: 'Anime' },
                    { id: 'comic', label: 'Comic' },
                    { id: 'critters', label: 'Critters' },
                    { id: 'vibes', label: 'Vibes' }
                  ] as { id: AvatarCategory; label: string }[]
                ).map((cat) => {
                  const active = avatarCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setAvatarCategory(cat.id)}
                      className={`px-3 py-1 rounded-[54px] text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#140404] text-white'
                          : 'bg-[#F5F5F5] text-[rgba(0,0,0,0.6)] hover:text-[#140404]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable 4-Column Character Grid */}
              <div className="grid grid-cols-4 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                {AVATAR_CATALOG.filter(
                  (item) => avatarCategory === 'all' || item.category === avatarCategory
                ).map((preset) => {
                  const active = !settings.avatarPhotoUrl && settings.avatarPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSettings(previous => ({ ...previous, avatarPreset: preset.id, avatarPhotoUrl: null }))}
                      className={`py-2.5 px-1.5 rounded-2xl border-[1.5px] flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#EAFAEE]/45 border-[#2ac852]'
                          : 'bg-white border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.22)]'
                      }`}
                    >
                      <StudentAvatar
                        preset={preset.id}
                        bgColor={settings.avatarBg}
                        photoUrl={null}
                        size="md"
                      />
                      <span className="text-[10.5px] font-medium text-[#140404] truncate max-w-full">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Backdrop Color Picker */}
            <div>
              <span className="block text-[11px] font-medium text-[rgba(0,0,0,0.6)] mb-2">
                Backdrop color
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {AVATAR_BG_SWATCHES.map((hex) => {
                  const selected = settings.avatarBg.toLowerCase() === hex.toLowerCase();
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => updateSetting('avatarBg', hex)}
                      title={hex}
                      className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                        selected
                          ? 'scale-110 ring-2 ring-[#2ac852] ring-offset-2 border-[rgba(0,0,0,0.2)]'
                          : 'border-[rgba(0,0,0,0.16)] hover:scale-105'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  );
                })}
                <label
                  title="Custom backdrop color"
                  className="w-7 h-7 rounded-full border border-[rgba(0,0,0,0.16)] cursor-pointer overflow-hidden relative"
                  style={{
                    background:
                      'conic-gradient(#7491FF, #FF90E0, #F9D25C, #2ac852, #7491FF)'
                  }}
                >
                  <input
                    type="color"
                    value={settings.avatarBg}
                    onChange={(e) => updateSetting('avatarBg', e.target.value)}
                    className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={() => void run(async () => {
                await onSaveAvatar(settings.avatarPreset, settings.avatarBg, Boolean(settings.avatarPhotoUrl));
                setShowAvatarModal(false);
                showToast('Avatar saved.');
              })}
              className="w-full py-2.5 rounded-[54px] bg-[#140404] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : null}

      {/* Custom Confirmation Modal */}
      {confirmDialog ? (
        <div
          onClick={closeConfirmation}
          className="fixed inset-0 z-50 bg-[#140404]/35 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            ref={modal}
            role="dialog"
            aria-modal="true"
            aria-label="Confirm settings action"
            tabIndex={-1}
            onKeyDown={event => modalKeys(event, closeConfirmation)}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-sm rounded-[28px] border border-[rgba(0,0,0,0.1)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF1EE] text-[#C43939] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={closeConfirmation}
                aria-label="Close confirmation"
                className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.1)] hover:border-[#140404] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-lg font-medium text-[#140404]">
              {confirmDialog === 'clear-flags'
                ? 'Clear all flagged questions?'
                : confirmDialog === 'reset-progress'
                ? `Reset ${settings.semester} progress?`
                : 'Delete your MORA account?'}
            </h3>
            <p className="text-xs text-[rgba(0,0,0,0.55)] mt-1.5 leading-relaxed">
              {confirmDialog === 'clear-flags'
                ? 'Your bookmarked questions will be removed from your Review Next queue. You can always re-flag them later.'
                : confirmDialog === 'reset-progress'
                ? 'This clears your solved history, module mastery bars, and Smart Practice rankings for this semester.'
                : 'This action is permanent and will remove your profile, saved attempts, and leaderboard entries.'}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={closeConfirmation}
                className="px-4 py-2 rounded-[54px] bg-[#F8F8F8] hover:bg-[rgba(0,0,0,0.08)] text-xs font-medium text-[#140404] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                disabled={busy}
                className="px-5 py-2 rounded-[54px] bg-[#C43939] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
              >
                {confirmDialog === 'clear-flags'
                  ? 'Clear flags'
                  : confirmDialog === 'reset-progress'
                  ? 'Reset progress'
                  : 'Delete account'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
