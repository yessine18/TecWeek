# Font Installation Instructions

To get the custom fonts working properly:

## Option 1: Add Font Files (Recommended)
1. Obtain the following font files:
   - **Amador Gothic**: AmadorGothic.woff2, AmadorGothic.woff
   - **Beeaty Weather Bold**: BeeathyWeatherBold.woff2, BeeathyWeatherBold.woff  
   - **Aesthetic Display**: AestheticDisplay.woff2, AestheticDisplay.woff
   - **Rocklogo**: Rocklogo.woff2, Rocklogo.woff

2. Place them in the `/public/fonts/` directory

## Option 2: Use Google Fonts Alternative (Quick Fix)
Replace the CSS font declarations with Google Fonts alternatives:

```css
/* In globals.css, replace @font-face declarations with: */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Crimson+Text:wght@400;600&family=Inter:wght@400;500;600&display=swap');

/* Then update the CSS variables to: */
--font-primary-heading: 'Playfair Display', serif;
--font-arabic-line: 'Amiri', 'Times New Roman', serif;
--font-display-accent: 'Crimson Text', serif;
--font-rocklogo: 'Inter', sans-serif;
--font-body: 'Montserrat', sans-serif;
```

## Current Fallbacks
The site currently works with these system fonts:
- Headings: Times New Roman, Georgia
- Body text: Montserrat (Google Fonts), system fonts
- Arabic: Times New Roman (basic support)

The website is fully functional even without the custom fonts!
