

## Slideshow Layout for Spice Showcase

Redesigning the SpiceShowcase section with a split-screen layout: product name/description on the left and a photo slideshow on the right.

---

## New Design Layout

```text
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│   [Cardamom]  [Black Pepper]  [Cinnamon]   <- Tab buttons         │
│                                                                    │
├─────────────────────────┬──────────────────────────────────────────┤
│                         │                                          │
│   The Queen of Spices   │    ┌────────────────────────────────┐   │
│                         │    │                                │   │
│   Our Premium           │    │         [Image 1]              │   │
│   Cardamom              │    │                                │   │
│                         │    │         ← slideshow →          │   │
│   Description text      │    │                                │   │
│   goes here...          │    └────────────────────────────────┘   │
│                         │                                          │
│   ✓ 100% Natural        │           ● ● ○ ○  (dots)               │
│   ✓ Hand-Selected       │                                          │
│   ✓ Highland Grown      │                                          │
│                         │                                          │
└─────────────────────────┴──────────────────────────────────────────┘
```

---

## Benefits

- Clean two-column layout separates information from visuals
- Slideshow allows users to browse through product images at their pace
- Product details are always visible while browsing photos
- Works well on both desktop (side-by-side) and mobile (stacked)
- Leverages existing Carousel component (Embla) already in the project

---

## Technical Implementation

### File Changes

| File | Action |
|------|--------|
| `src/components/SpiceShowcase.tsx` | Refactor to new split-screen layout with carousel |

### New Layout Structure

1. **Container**: Two-column grid on desktop, stacked on mobile
2. **Left Column**: Product name, subtitle, description, and feature list
3. **Right Column**: Image carousel with navigation arrows and dot indicators
4. **Tab Navigation**: Keep existing tabs at the top to switch between spices

### Components Used

- Existing `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` from `@/components/ui/carousel`
- Tailwind CSS grid for responsive layout
- Embla Carousel API for dot indicators (current slide tracking)

### Key Features

- **Auto-sizing images**: Each image fills the carousel container with proper aspect ratio
- **Navigation arrows**: Styled to match the site's aesthetic
- **Dot indicators**: Show current position in the slideshow
- **Smooth transitions**: Fade/slide animations when changing images
- **Responsive**: Stacks vertically on mobile, side-by-side on desktop

### Data Structure (unchanged)

```typescript
const spiceCollections = {
  cardamom: {
    title: "Our Premium Cardamom",
    subtitle: "The Queen of Spices",
    description: "...",
    images: [card1, card2, card3, card4],
    features: [...]
  }
}
```

---

## Responsive Behavior

| Screen Size | Layout |
|-------------|--------|
| Desktop (lg+) | Side-by-side: text left, slideshow right |
| Tablet (md) | Side-by-side with smaller proportions |
| Mobile (sm) | Stacked: slideshow on top, text below |

