# Image Placement Guide

This guide shows you exactly where to place each image file and what names to use.

## Directory Structure

```
public/images/
├── logo/
│   ├── congress-logo-dark.png
│   └── congress-logo-light.png
├── speakers/
│   ├── amina-hassan.png
│   ├── mohamed-zaidi.png
│   ├── sarah-al-mahmoud.png
│   ├── ahmad-ben-ali.png
│   ├── leila-nasri.png
│   └── omar-khelifi.png
├── icons/
│   ├── global-synergy.png
│   ├── innovative-learning.png
│   └── empowered-growth.png
└── partners/
    ├── techcorp-global.png
    ├── innovatelabs.png
    ├── futuretech.png
    ├── quantumleap.png
    ├── smartsolutions.png
    ├── nextgen-systems.png
    ├── cloudtech.png
    ├── datavision.png
    └── cyberguard.png
```

## Congress Logo

### File Requirements:
- **Format**: PNG with transparency
- **Size**: 512x512px (square format for flexibility)
- **Quality**: High resolution for crisp display at all sizes

### Files Needed:
1. `public/images/logo/congress-logo-dark.png` - Dark/gold logo for light mode
2. `public/images/logo/congress-logo-light.png` - Light/white logo for dark mode

### Current Implementation:
- **Location**: `Navbar.tsx` lines 45-60
- **Behavior**: Automatically switches based on theme (light/dark mode)
- **Size**: Displays as 32x32px in navbar
- **Fallback**: Currently updated from "C" placeholder to logo images

### Theme Switching:
- Light mode → Shows dark/gold logo (`congress-logo-dark.png`)
- Dark mode → Shows light/white logo (`congress-logo-light.png`)
- Uses Tailwind's `dark:` prefix for automatic theme detection

## Speaker Photos (PNG Format)

### File Requirements:
- **Format**: PNG
- **Size**: 400x400px or 512x512px (square format)
- **Quality**: High resolution for crisp display

### Files Needed:
1. `public/images/speakers/amina-hassan.png` - Dr. Amina Hassan (AI Research Director)
2. `public/images/speakers/mohamed-zaidi.png` - Prof. Mohamed Zaidi (Blockchain Architect)
3. `public/images/speakers/sarah-al-mahmoud.png` - Sarah Al-Mahmoud (Quantum Computing Specialist)
4. `public/images/speakers/ahmad-ben-ali.png` - Dr. Ahmad Ben Ali (Robotics Engineer)
5. `public/images/speakers/leila-nasri.png` - Leila Nasri (Fintech Pioneer)
6. `public/images/speakers/omar-khelifi.png` - Omar Khelifi (Space Technology Expert)

### Current Status:
Currently showing as placeholder divs with letter avatars and "Photo Placeholder" text in `SpeakersSection.tsx` lines 180-190.

## 3D Icons

### File Requirements:
- **Format**: PNG or WebP
- **Size**: 256x256px or 512x512px (square format)
- **Style**: 3D rendered icons with transparency

### Files Needed:
1. `public/images/icons/global-synergy.png` - 3D globe or network icon
2. `public/images/icons/innovative-learning.png` - 3D brain, book, or lightbulb icon
3. `public/images/icons/empowered-growth.png` - 3D growth chart, rocket, or tree icon

### Current Status:
Currently showing as placeholder divs with regular Lucide icons and "3D Icon Placeholder" text in `AboutSection.tsx` lines 165-170.

## Company Logos

### File Requirements:
- **Format**: PNG or SVG (for logos with transparency)
- **Size**: 200x100px or similar aspect ratio
- **Background**: Transparent for better integration

### Files Needed:

**Platinum Partners:**
- `public/images/partners/techcorp-global.png`
- `public/images/partners/innovatelabs.png`

**Gold Partners:**
- `public/images/partners/futuretech.png`
- `public/images/partners/quantumleap.png`

**Silver Partners:**
- `public/images/partners/smartsolutions.png`
- `public/images/partners/nextgen-systems.png`

**Bronze Partners:**
- `public/images/partners/cloudtech.png`
- `public/images/partners/datavision.png`
- `public/images/partners/cyberguard.png`

### Current Status:
Currently showing company names as text in gradient boxes in `PartnersSection.tsx`.

## Implementation Steps

### Step 1: Add Image Files
Place all image files in their respective directories with the exact names shown above.

### Step 2: Update Components
After adding images, you'll need to update the components to use Next.js Image components:

#### For SpeakersSection.tsx:
Replace the placeholder div (lines ~180-190) with:
```tsx
<div className="relative mb-6">
  <Image
    src={`/images/speakers/${speaker.name.toLowerCase().replace(/[.\s]/g, '-')}.png`}
    alt={speaker.name}
    width={400}
    height={400}
    className="w-full h-64 object-cover rounded-lg"
  />
</div>
```

#### For AboutSection.tsx:
Replace the placeholder div (lines ~165-170) with:
```tsx
<div className="relative mb-6">
  <Image
    src={`/images/icons/${card.title.toLowerCase().replace(/\s+/g, '-')}.png`}
    alt={card.title}
    width={256}
    height={256}
    className="w-full h-48 object-contain"
  />
</div>
```

#### For PartnersSection.tsx:
Replace the text display with:
```tsx
<Image
  src={`/images/partners/${partner.name.toLowerCase().replace(/\s+/g, '-')}.png`}
  alt={partner.name}
  width={200}
  height={100}
  className="max-w-full max-h-full object-contain"
/>
```

### Step 3: Import Next.js Image
Don't forget to add the import at the top of each component:
```tsx
import Image from 'next/image'
```

## Notes
- All image paths are relative to the `public` directory
- Next.js automatically optimizes images for better performance
- Use consistent naming convention (lowercase with hyphens)
- Test that all images load correctly after implementation
