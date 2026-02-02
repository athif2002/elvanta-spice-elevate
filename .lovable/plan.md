
# Add Locations Section to Footer

## Overview
Add India and Canada as the areas of operations in the footer, displaying them as business locations at the bottom of the page.

## Current State
The footer currently has:
- Brand section with logo and tagline (spans 2 columns)
- Quick Links section
- Social media links section
- Bottom bar with copyright

The grid is set up as 4 columns on large screens.

## Changes Required

### File: `src/components/Footer.tsx`

1. **Import MapPin icon** from lucide-react to visually represent locations

2. **Add a new "Our Locations" section** in the grid with:
   - India with a flag emoji or icon
   - Canada with a flag emoji or icon
   - Brief text indicating these are the areas of operations

3. **Adjust grid layout** - The current layout has Brand (2 cols), Quick Links (1 col), Social (1 col). We can:
   - Add the locations section to the existing grid
   - Or place it in the bottom bar area

## Implementation Approach

Add a new column to the footer grid for locations:

```tsx
{/* Locations */}
<div>
  <h4 className="font-serif font-semibold text-lg mb-4">Our Locations</h4>
  <ul className="space-y-3">
    <li className="flex items-center gap-2 text-primary-foreground/70">
      <MapPin size={16} />
      <span>India</span>
    </li>
    <li className="flex items-center gap-2 text-primary-foreground/70">
      <MapPin size={16} />
      <span>Canada</span>
    </li>
  </ul>
</div>
```

## Grid Adjustment

To accommodate the new section, we'll adjust the Brand section to span only 1 column on large screens, giving us:
- Brand (1 col)
- Quick Links (1 col)
- Social (1 col)
- Locations (1 col)

This creates a balanced 4-column layout on desktop.

## Visual Result

The footer will now show:
| Brand + Tagline | Quick Links | Connect With Us | Our Locations |
|-----------------|-------------|-----------------|---------------|
| Logo            | Home        | Social icons    | India         |
| Description     | Products    |                 | Canada        |
|                 | Our Story   |                 |               |
|                 | Contact     |                 |               |
