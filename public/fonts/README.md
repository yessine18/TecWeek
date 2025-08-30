# Custom Fonts Directory

Place your custom font files here:

## Required Fonts

1. **Amador Gothic** - Primary headings (h1, h2)
   - `AmadorGothic.woff2`
   - `AmadorGothic.woff`

2. **Beeaty Weather Bold** - Arabic lines
   - `BeeathyWeatherBold.woff2`
   - `BeeathyWeatherBold.woff`

3. **Aesthetic Display** - Display accent (h3, card titles)
   - `AestheticDisplay.woff2`
   - `AestheticDisplay.woff`

4. **Rocklogo** - Minimal use (card subtitles)
   - `Rocklogo.woff2`
   - `Rocklogo.woff`

## Font Usage

These fonts are already configured in `globals.css` with `@font-face` rules and CSS variables:

- `--font-primary-heading` → Amador Gothic
- `--font-arabic-line` → Beeaty Weather Bold  
- `--font-display-accent` → Aesthetic Display
- `--font-rocklogo` → Rocklogo
- `--font-body` → Montserrat (Google Fonts)

Once you add the font files here, they will automatically be available throughout the application.
