# Carthaginian Congress - Futuristic Technology Summit Website

A stunning, modern Next.js 14+ application featuring the "Futuristic Carthaginian" design theme, combining ancient wisdom with cutting-edge technology aesthetics.

## 🎨 Design System

### Color Palette
- **Parchment Background**: `#FDFBF6` - Warm, off-white like ancient parchment
- **Luminous Gold**: `#D4AF37` - Primary accent color
- **Carthaginian Purple**: `#8A2BE2` - Secondary accent color  
- **Soft Silver**: `#C0C0C0` - Tertiary accent color
- **Dark Charcoal**: `#333333` - Text color

### Typography
- **Primary Headings (h1, h2)**: Amador Gothic
- **Arabic Line**: Beeaty Weather Bold (for poetic Arabic phrases)
- **Display Accent (h3, card titles)**: Aesthetic Display
- **Minimal Use (card subtitles)**: Rocklogo
- **Body Text**: Montserrat (Google Fonts)

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Custom Fonts**
   Place your custom font files in the `/public/fonts/` directory:
   - `AmadorGothic.woff2` and `AmadorGothic.woff`
   - `BeeathyWeatherBold.woff2` and `BeeathyWeatherBold.woff`
   - `AestheticDisplay.woff2` and `AestheticDisplay.woff`
   - `Rocklogo.woff2` and `Rocklogo.woff`

3. **Add 3D Elements**
   Place your 3D element PNG files in the `/public/elements/` directory

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
carthaginian-congress/
├── app/
│   ├── globals.css          # Global styles & design system
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx            # Main page component
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx     # Hero with countdown timer
│   │   ├── AboutSection.tsx    # About with stats & cards
│   │   ├── SpeakersSection.tsx # Team carousel
│   │   └── PartnersSection.tsx # Partners grid
│   └── shared/
│       ├── Navbar.tsx          # Responsive navigation
│       └── Footer.tsx          # Rich footer with links
├── public/
│   ├── elements/              # 3D element PNGs
│   └── fonts/                 # Custom font files
└── [config files]
```

## 🎭 Key Features

### Hero Section
- **Stunning countdown timer** to congress date
- **Central 3D element placeholder** for main visual
- **Floating decorative elements** with animations
- **Responsive design** with mobile optimization
- **Arabic line**: "ادخل قرطاج - Enter Byrsa"

### About Section
- **Three feature cards** with 3D icon placeholders:
  - Global Synergy (التآزر العالمي)
  - Innovative Learning (التعلم المبتكر)  
  - Empowered Growth (النمو المتمكن)
- **Statistics showcase** with animated counters
- **Mission statement** in elegant card design

### Speakers Section
- **Carousel implementation** with smooth slide transitions
- **Carthaginian placeholders** for speaker photos
- **Social media integration** (LinkedIn, Twitter, Website)
- **Expertise tags** for each speaker
- **Arabic title**: "صناع الأسطورة - Forgers of the Legend"

### Partners Section  
- **Tiered partner display** (Platinum, Gold, Silver, Bronze)
- **Hover effects** with glow animations
- **Responsive grid layouts** for different screen sizes
- **Partnership CTA** with download options

### Navigation & Footer
- **Glass morphism navbar** with scroll effects
- **Mobile-responsive menu** with smooth animations
- **Rich footer** with contact info, social links, and Tunisian map element
- **Smooth scroll** navigation between sections

## 🎨 Custom CSS Classes

### Button Styles
- `.btn-primary` - Gradient primary button
- `.btn-secondary` - Outlined secondary button

### Card Styles  
- `.card-carthaginian` - Main card component with hover effects

### Typography
- `.arabic-line` - Styled Arabic text elements

### Animations
- `.animate-float` - Floating animation for decorative elements
- `.animate-glow` - Glowing effect
- `.animate-shimmer` - Shimmer background effect

## 🔧 Customization

### Update Congress Information
Edit the congress date in `HeroSection.tsx`:
```typescript
const congressDate = new Date('2024-12-15T09:00:00').getTime()
```

### Add Real Speakers
Replace mock data in `SpeakersSection.tsx` with real speaker information.

### Add Real Partners
Replace mock data in `PartnersSection.tsx` with actual partner information.

### Customize Colors
Modify CSS variables in `globals.css`:
```css
:root {
  --bg-parchment: #FDFBF6;
  --accent-gold: #D4AF37;
  --accent-purple: #8A2BE2;
  --accent-silver: #C0C0C0;
  --text-dark: #333333;
}
```

## 📱 Responsive Design

- **Mobile-first approach** with progressive enhancement
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Fluid typography** using `clamp()` for optimal scaling
- **Touch-friendly interactions** on mobile devices
- **Optimized animations** with reduced motion support

## 🚀 Performance Features

- **Next.js 14+ App Router** for optimal performance
- **Framer Motion** for smooth animations
- **CSS-in-JS** with Tailwind CSS
- **Font optimization** with `font-display: swap`
- **Image optimization** built into Next.js
- **SEO-friendly** with proper meta tags

## 🎭 Animation Details

- **Staggered animations** for card reveals
- **Smooth page transitions** with Framer Motion
- **Hover interactions** throughout the site
- **Scroll-triggered animations** for section reveals
- **Mobile-optimized** touch interactions

## 🔗 External Dependencies

- **Next.js 14+**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **Google Fonts**: Montserrat font

## 📋 Todo/Customization Checklist

- [ ] Add custom font files to `/public/fonts/`
- [ ] Replace 3D element placeholders with actual images
- [ ] Update speaker information with real data
- [ ] Add actual partner logos and information
- [ ] Configure congress date and location
- [ ] Add real contact information
- [ ] Set up social media links
- [ ] Add favicon and meta images
- [ ] Configure Google Analytics (if needed)
- [ ] Set up form handling for registration/contact

## 🎯 Browser Support

- **Chrome/Edge**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Mobile browsers**: iOS 14+, Android Chrome 90+

## 🤝 Contributing

This is a custom project built for the Carthaginian Congress. Feel free to fork and adapt for your own events or conferences.

---

**Built with ❤️ using the Futuristic Carthaginian design system - where ancient wisdom meets modern technology.**
