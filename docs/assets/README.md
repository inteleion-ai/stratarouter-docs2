# Logo Placeholder Instructions

## Required Logo Files

Please add your StrataRouter SR5 logo files to this directory:

### 1. **logo.png** (Required)
- Size: 256x256px or larger (square or horizontal)
- Format: PNG with transparency
- Used in: Header navigation and footer
- Recommended: Horizontal logo with text "StrataRouter"

### 2. **favicon.ico** (Required)
- Size: 32x32px
- Format: ICO
- Used in: Browser tab icon

### 3. **logo-dark.png** (Optional)
- Size: Same as logo.png
- Format: PNG with transparency
- Used in: Dark mode (if different from light mode)

## Temporary SVG Logo

Until you add your actual logo, here's an SVG you can use:

```svg
<svg width="200" height="50" xmlns="http://www.w3.org/2000/svg">
  <!-- SR Icon -->
  <circle cx="25" cy="25" r="20" fill="#0066FF"/>
  <text x="25" y="32" font-family="Arial, sans-serif" font-size="24" font-weight="bold" 
        fill="white" text-anchor="middle">SR</text>
  
  <!-- StrataRouter Text -->
  <text x="55" y="32" font-family="Arial, sans-serif" font-size="20" font-weight="600" 
        fill="#0A0A0A">StrataRouter</text>
</svg>
```

## How to Add Your Logo

1. Save your logo files in this directory:
   ```
   docs/assets/logo.png
   docs/assets/favicon.ico
   ```

2. The mkdocs.yml is already configured to use them:
   ```yaml
   theme:
     logo: assets/logo.png
     favicon: assets/favicon.ico
   ```

3. Rebuild the docs:
   ```bash
   mkdocs serve
   ```

## Logo Guidelines

### Recommended Specifications
- **Primary Color**: #0066FF (StrataRouter Blue)
- **Background**: Transparent
- **Style**: Modern, clean, tech-forward
- **Format**: Vector (SVG) or high-res PNG

### Usage in Header
- Max height: 32-40px
- Should be readable at small sizes
- Works on both light and dark backgrounds

### Usage in Footer
- Max height: 32px
- Can include full wordmark
- Maintain consistent brand

## Current Status

⚠️ **Action Required**: Replace this README with actual logo files

- [ ] logo.png (main logo)
- [ ] favicon.ico (browser icon)
- [ ] logo-dark.png (optional, for dark mode)

Once you add these files, delete this README.md file.
