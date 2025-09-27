# Logo Setup Instructions

## Adding Your White Logo

1. **Save your white logo** as `logo-white.png` in the `public` folder
2. **The logo should be:**
   - White text on transparent background
   - PNG format
   - Recommended size: 300-400px wide
   - Named exactly: `logo-white.png`

## File Location
```
your-project/
├── public/
│   └── logo-white.png  ← Place your logo here
├── src/
└── ...
```

## Current Logo Reference
The app is currently looking for: `/logo-white.png`

If you need to change the filename, update this line in `src/app/page.tsx`:
```tsx
src="/logo-white.png"
```

## Logo Display
- The logo will appear at the top of the page
- It will be centered and responsive
- Maximum width: 300px (adjustable in the CSS) 