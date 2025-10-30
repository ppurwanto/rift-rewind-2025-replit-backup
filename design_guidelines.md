# Rift Rewind Design Guidelines

## Design Approach

**Reference-Based Gaming Aesthetic**: Drawing inspiration from League of Legends client, Riot Games branding, and premium gaming stat platforms (op.gg, U.GG, Mobalytics) while creating a distinct Rift Rewind identity. Focus on creating an immersive, premium experience that celebrates player achievements with hextech-inspired UI elements and competitive gaming energy.

## Core Design Principles

1. **Competitive Gaming Excellence**: Bold, confident design that makes players feel powerful
2. **Data Storytelling**: Transform statistics into compelling visual narratives
3. **Hextech Premium**: Polished, professional aesthetic worthy of a hackathon winner
4. **Instant Recognition**: League-inspired without copying - create unique brand identity

## Typography System

**Primary Headings** (H1-H2):
- Font: Inter or Rubik (700-800 weight)
- Sizes: 3xl to 5xl (desktop), 2xl to 4xl (mobile)
- Style: All caps for major headings, tight letter-spacing (-0.02em)
- Treatment: Consider subtle text shadows for depth on dark backgrounds

**Secondary Headings** (H3-H4):
- Font: Inter or Rubik (600-700 weight)
- Sizes: xl to 2xl
- Style: Sentence case, medium letter-spacing

**Body Text**:
- Font: Inter (400-500 weight)
- Sizes: base to lg
- Line height: 1.6 for readability

**Data/Statistics**:
- Font: JetBrains Mono or Roboto Mono (500-700 weight)
- Use for power levels, KDA, stats
- Creates technical, competitive feel

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Card gaps: gap-6 to gap-8
- Form elements: space-y-4 to space-y-6

**Container Strategy**:
- Full-width hero: w-full with max-w-7xl inner container
- Content sections: max-w-6xl mx-auto
- Leaderboard table: max-w-5xl mx-auto

## Component Library

### Hero Section
**Layout**: Full-width (100vh or 80vh), centered content with overlay
**Image**: Epic League of Legends battle scene or Summoner's Rift panorama with gradient overlay (dark to transparent)
**Content Structure**:
- Large centered logo or "RIFT REWIND" title
- Subtitle: "Your 2024 League Journey Analyzed by AI"
- Prominent search component (detailed below)
- Secondary text: "Powered by AWS & Riot Games API"

### Player Search Component
**Design**: Premium, centered card-style interface
**Structure**:
- Glass-morphism effect (backdrop-blur with semi-transparent background)
- Two-input layout: Game Name (larger) + Tag Line (smaller, prefix with #)
- Search button with loading state animation
- Helper text: "Example: Hide on bush#NA1"
- Error state: Red border with helpful message
**Treatment**: Elevated with subtle shadow, rounded corners (rounded-xl)

### Leaderboard Section
**Layout**: Full-width table within constrained container
**Header**:
- Section title: "TOP SUMMONERS" or "POWER LEVEL RANKINGS"
- Filter tabs (if applicable): "All Time", "This Month", "This Week"

**Table Design**:
- Header: Sticky positioning, darker background, bold text
- Columns: Rank | Player | Power Level | Tier Badge | View Stats (action)
- Row styling: Alternating subtle background, hover effect with border accent
- Rank display: Large, prominent numbers for top 3 (gold, silver, bronze treatment)
- Top 3 special treatment: Larger rows, subtle glow effect

**Tier Badge System**:
- Visual: Custom rank emblems (use Data Dragon rank assets)
- Placement: Icon + text label
- Hierarchy: Create 5-7 tiers (e.g., Iron to Challenger equivalents for power levels)

**Mobile Adaptation**: Convert to card-based layout with key info visible, expandable details

### Player Metrics Modal/Drawer
**Trigger**: Click on any leaderboard row
**Layout**: Full-screen overlay or side drawer (drawer from right preferred)

**Content Structure**:
1. **Header Section**:
   - Player name + tag (large)
   - Total power level (prominent display)
   - Close button (top-right)

2. **Power Level Breakdown** (primary focus):
   - Visual bar chart showing 5 categories:
     * Combat (max 3000)
     * Objectives (max 2500)
     * Vision (max 1500)
     * Economy (max 1500)
     * Clutch (max 1500)
   - Horizontal bars with fill animations, value labels

3. **Recent Matches Grid** (2-column on desktop):
   - Cards showing: Champion icon, KDA, Win/Loss, Duration
   - Champion images from Data Dragon API
   - Color-coded borders (green=win, red=loss)

4. **Detailed Stats Tabs**:
   - Tab navigation: Overview | Combat | Vision | Economy | Clutch
   - Each tab shows relevant metrics in grid layout
   - Use icons (Heroicons) for visual hierarchy

**Styling**: Dark modal background with elevated content card, smooth entrance animation

### Data Visualization Components
**Stat Cards**:
- Compact cards (rounded-lg, p-6)
- Icon + Label + Value layout
- Subtle border, hover lift effect
- Use grid layout: 2-col mobile, 3-4 col desktop

**Progress Bars**:
- Rounded-full style
- Gradient fills from start to end
- Animated width on reveal
- Show percentage or absolute values

**KDA Display**:
- Special formatting: K/D/A with separators
- Color coding: Green (positive), red (negative), gray (neutral)
- Ratio calculation displayed prominently

## Visual Treatments

### Effects & Polish
- **Glass-morphism**: Use on floating cards and search component (backdrop-blur-md, bg-opacity-10)
- **Gradients**: Subtle gradients for headers and premium elements
- **Shadows**: Layered shadows for depth (shadow-lg, shadow-xl on interactive elements)
- **Borders**: Accent borders (border-l-4 or border-t-2) in theme colors on important cards
- **Icons**: Use Heroicons exclusively - sword, shield, eye, coin for stat categories

### Hover States
- Cards: Slight lift (translateY(-2px)), increased shadow
- Buttons: Brightness increase, scale(1.02)
- Table rows: Background brightness increase, subtle left border accent
- Links: Underline decoration with offset

### Loading States
- Skeleton screens for leaderboard (pulse animation)
- Spinner for search (circular rotation)
- Shimmer effect for loading cards

## Animations
**Use Sparingly** - only where they enhance UX:
1. Hero section: Fade-in on load (1s duration)
2. Leaderboard rows: Stagger fade-in on initial render (50ms delay per row)
3. Modal entrance: Slide from right (300ms)
4. Stat bars: Fill animation on reveal (800ms with ease-out)
5. Search button: Pulse on hover, loading spinner on submit

## Images

**Hero Background**: 
- Epic League of Legends teamfight or Summoner's Rift landscape
- Apply gradient overlay (from rgba(0,0,0,0.7) to rgba(0,0,0,0.3))
- Source from official Riot press kit or high-quality fan art
- Position: center, cover

**Champion Icons**:
- Use Data Dragon CDN for all champion portraits
- Size: 48px to 64px in match history
- Rounded borders (rounded-md)

**Rank Emblems**:
- Data Dragon ranked emblems for tier system
- Size: 32px to 48px
- Place next to power level in leaderboard

## Accessibility
- All interactive elements have focus states with visible outlines
- Sufficient color contrast for text (WCAG AA minimum)
- Form inputs have associated labels
- Modal has keyboard navigation and ESC to close
- Table is fully keyboard navigable