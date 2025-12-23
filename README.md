# Trend AI - iOS Prototype (Web)

High-fidelity web prototype of Trend AI, a library of trending AI content presets. This is a frontend-only prototype designed for web testing, styled to look and feel like a native iOS app.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Core Flow
- ✅ Splash screen with logo
- ✅ Onboarding (3 screens) with "Try a preset" CTA
- ✅ Trends feed with region selector, filters, and hot badges
- ✅ Preset detail screen with requirements and instructions
- ✅ Input picker (mock photos/videos)
- ✅ Generation progress with animated steps
- ✅ Result screen with share options and watermark
- ✅ Paywall for Pro features

### Additional Screens
- ✅ Explore (search + categories)
- ✅ Library (saved presets + recent results)
- ✅ Profile (subscription, settings, region, language)

### UX Features
- ✅ iOS-style design system (colors, spacing, typography)
- ✅ Smooth animations (Framer Motion)
- ✅ Haptic feedback simulation (vibration API)
- ✅ Skeleton loaders
- ✅ Pull-to-refresh simulation
- ✅ Regional filtering
- ✅ Localization structure (EN + ES placeholder)
- ✅ Pro/Free subscription model

## Project Structure

```
/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Home (splash/onboarding)
│   ├── trends/            # Trends feed
│   ├── preset/[id]/       # Preset detail
│   ├── generate/[id]/     # Input picker
│   ├── generating/[id]/   # Generation progress
│   ├── result/[id]/       # Result screen
│   ├── explore/           # Explore/search
│   ├── library/           # Saved + results
│   ├── profile/           # Profile + settings
│   └── paywall/           # Paywall screen
├── components/
│   ├── design/            # Design system (Button, Card, Skeleton)
│   ├── navigation/        # NavBar, TabBar
│   ├── presets/           # PresetCard component
│   └── screens/           # Splash, Onboarding
├── context/
│   └── AppContext.tsx     # Global app state
├── services/
│   ├── PresetService.ts   # Preset data service
│   └── RemoteConfigService.ts
├── data/
│   ├── presets.json       # 18 sample presets
│   └── remote_config.json # Remote config simulation
└── types/
    └── index.ts           # TypeScript types
```

## Data Model

### Preset
- `id`, `version`, `title`, `description`
- `previewAssetName`, `type`, `requiredInputs`
- `isPro`, `tags`, `regionAvailability`
- `popularity`, `updatedAt`, `presetId`

### App State
- User subscription status (isPro)
- Selected region and language
- Saved preset IDs
- Recent generation results

## Mock Features

- **AI Generation**: Simulated with progress steps and delays
- **Media Picker**: Mock photo/video grid using placeholder images
- **Subscriptions**: Mock purchase flow (toggle Pro in Profile settings)
- **Backend**: All data loaded from local JSON files
- **Permissions**: UI placeholders only

## Design System

- **Colors**: iOS system colors (blue, green, red, etc.)
- **Spacing**: iOS-standard spacing units
- **Typography**: SF Pro Display/Text system fonts
- **Components**: Card, Button, Skeleton with iOS styling
- **Animations**: Smooth transitions using Framer Motion

## Testing

- Use the Profile screen to toggle "Mock Pro Subscription" for testing Pro features
- Change region in Trends/Profile to see filtered presets
- All presets are loaded from `data/presets.json`
- Remote config in `data/remote_config.json` controls features

## Tech Stack

- **Next.js 14** - App Router
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

