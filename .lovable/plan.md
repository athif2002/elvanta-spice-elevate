

# Fix Footer Logo - Use Transparent Logo

## The Problem
The footer is using `logo1.jpg` which has a non-transparent background. When the CSS filter `brightness-0 invert` is applied to make it visible on the dark footer, the background becomes a white square.

## The Solution
Switch the footer to use the same transparent logo (`logo_transparent.png`) that the navbar uses. This will display properly with the invert filter since it has no background to turn white.

## Changes Required

### File: `src/components/Footer.tsx`

**Line 2** - Change the import from:
```typescript
import logo from '@/assets/logo1.jpg';
```
to:
```typescript
import logo from '@/assets/logo_transparent.png';
```

That's it! The transparent logo will work correctly with the `brightness-0 invert` filter, showing the logo properly on the dark footer background without any white square.

