export type Region = 'US' | 'Global' | 'JP' | 'EU' | 'KR';
export type InputType = 'selfie' | 'photo' | 'video' | 'text';
export type PresetType = 'video' | 'photo' | 'face' | 'meme' | 'anime' | 'glitch';
export type Language = 'en' | 'es';

export interface Preset {
  id: string;
  version: string;
  title: string;
  description: string;
  previewAssetName: string;
  type: PresetType;
  requiredInputs: InputType[];
  isPro: boolean;
  tags: string[];
  regionAvailability: Region[];
  popularity: number;
  updatedAt: string;
  presetId: string; // Display ID like "TELEPORT_01"
}

export interface RemoteConfig {
  featuredPresetIds: string[];
  paywallEnabled: boolean;
  watermarkEnabled: boolean;
  defaultRegion: Region;
}

export interface GenerationResult {
  id: string;
  presetId: string;
  presetName: string;
  previewUrl: string;
  createdAt: string;
}

export interface AppState {
  isPro: boolean;
  region: Region;
  language: Language;
  savedPresetIds: string[];
  recentResults: GenerationResult[];
  hasCompletedOnboarding: boolean;
}

