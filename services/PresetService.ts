import { Preset, Region } from '@/types';
import presetsData from '@/data/presets.json';

export class PresetService {
  private presets: Preset[] = presetsData as Preset[];

  getAllPresets(region?: Region): Preset[] {
    if (!region) {
      return this.presets;
    }
    return this.presets.filter(preset => 
      preset.regionAvailability.includes(region) || 
      preset.regionAvailability.includes('Global')
    );
  }

  getPresetById(id: string): Preset | undefined {
    return this.presets.find(p => p.id === id);
  }

  getTrendingPresets(region?: Region, limit: number = 20): Preset[] {
    const filtered = this.getAllPresets(region);
    return filtered
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, limit);
  }

  getPresetsByType(type: string, region?: Region): Preset[] {
    const filtered = this.getAllPresets(region);
    return filtered.filter(p => p.type === type);
  }

  searchPresets(query: string, region?: Region): Preset[] {
    const filtered = this.getAllPresets(region);
    const lowerQuery = query.toLowerCase();
    return filtered.filter(preset =>
      preset.title.toLowerCase().includes(lowerQuery) ||
      preset.description.toLowerCase().includes(lowerQuery) ||
      preset.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  getFeaturedPresets(featuredIds: string[], region?: Region): Preset[] {
    const filtered = this.getAllPresets(region);
    return featuredIds
      .map(id => filtered.find(p => p.id === id))
      .filter((p): p is Preset => p !== undefined);
  }
}

export const presetService = new PresetService();

