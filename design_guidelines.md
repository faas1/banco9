# Design Guidelines: Pluggy.ai MVP Authentication System

## Design Approach
**System-Based Approach** using fintech best practices inspired by Stripe, Plaid, and Nubank - prioritizing clarity, trust, and security for financial authentication flows.

## Core Design Principles
1. **Trust Through Simplicity**: Clean, uncluttered interface that communicates security
2. **Progressive Disclosure**: Show only necessary information at each step
3. **Status Clarity**: Clear visual feedback for each authentication state
4. **Brazilian Context**: Design sensibility aligned with local fintech standards

## Color Palette

### Light Mode
- **Background**: 0 0% 100% (pure white)
- **Surface**: 220 13% 97% (light gray cards)
- **Primary**: 230 35% 45% (trustworthy blue)
- **Success**: 142 76% 36% (green for successful connection)
- **Error**: 0 84% 60% (red for errors)
- **Text Primary**: 220 9% 15% (dark gray)
- **Text Secondary**: 220 9% 46% (medium gray)
- **Border**: 220 13% 91% (subtle borders)

### Dark Mode
- **Background**: 222 47% 11% (dark blue-gray)
- **Surface**: 217 33% 17% (elevated dark cards)
- **Primary**: 217 91% 60% (bright blue)
- **Success**: 142 76% 45% (brighter green)
- **Error**: 0 84% 65% (bright red)
- **Text Primary**: 210 40% 98% (off-white)
- **Text Secondary**: 215 20% 65% (light gray)
- **Border**: 217 33% 24% (subtle dark borders)

## Typography
- **Font Family**: Inter (via Google Fonts CDN) - clean, professional, excellent legibility
- **Headings**: 
  - H1: text-3xl md:text-4xl font-bold (page title)
  - H2: text-xl md:text-2xl font-semibold (step titles)
- **Body**: text-base font-normal (forms, descriptions)
- **Labels**: text-sm font-medium (form labels)
- **Helper Text**: text-xs (validation messages, hints)

## Layout System
**Spacing Units**: Consistent use of Tailwind units 4, 6, 8, 12 for predictable rhythm
- Component padding: p-6 to p-8
- Section spacing: space-y-6 to space-y-8
- Form field gaps: gap-4
- Container max-width: max-w-md (centered, focused authentication flow)

## Component Library

### Container Structure
- Centered single-column layout (max-w-md mx-auto)
- Generous top padding (pt-12 to pt-16) for breathing room
- Card-based design with rounded corners (rounded-lg to rounded-xl)
- Subtle shadow on cards (shadow-sm in light, border in dark)

### Form Elements
- **Input Fields**: 
  - Large touch targets (h-12)
  - Rounded corners (rounded-lg)
  - Clear focus states with primary color ring
  - Prefix icons for context (bank icon, CPF icon)
- **Select/Dropdown** (Bank Selection):
  - Custom styled with bank logos
  - Search functionality for quick bank finding
  - Grid display with bank logos and names
- **CPF Input**:
  - Auto-formatted mask (###.###.###-##)
  - Real-time validation feedback
  - Helper text below for guidance

### QR Code Display
- **Container**: 
  - Centered card (bg-white in both modes for QR contrast)
  - Ample padding around QR (p-8)
  - Loading skeleton while generating
- **Status Indicators**:
  - Spinner during token generation
  - Success checkmark with animation
  - Error state with retry button

### Buttons
- **Primary**: 
  - Full-width (w-full) for main actions
  - Height h-12 for comfortable tapping
  - Primary color background with white text
  - Hover state with slight darkening
- **Secondary**: 
  - Outline variant for back/cancel actions
  - Same height consistency

### Status Messages
- **Success**: Green background with checkmark icon (Heroicons)
- **Error**: Red background with alert icon
- **Info**: Blue background with info icon
- Rounded corners (rounded-lg), padding p-4, icon + text layout

## Step-by-Step Flow Design

### Step 1: Bank Selection
- Title "Selecione seu Banco"
- Search input at top (sticky)
- Grid of bank cards (grid-cols-2 md:grid-cols-3)
- Each card: bank logo, name, hover effect
- Clear selection state (border highlight)

### Step 2: CPF Entry
- Title "Digite seu CPF"
- Single focused input field
- Auto-format as user types
- Validation feedback (checkmark when valid)
- "Continuar" button (disabled until valid)

### Step 3: QR Code Display
- Title "Escaneie o QR Code"
- Centered QR code on white background
- Instructions below in secondary text
- Status area for connection feedback
- "Conectar Novamente" button if needed

## Icons
**Library**: Heroicons (via CDN) - consistent, professional icon set
- Bank icon for selection step
- User icon for CPF field
- QR code icon for final step
- Check circle for success
- X circle for errors
- Arrow left for back navigation

## Animations
**Minimal and Purposeful**:
- Smooth transitions between steps (fade in/out, duration-200)
- Loading spinner for async operations
- Success checkmark animation (scale + fade)
- Avoid decorative animations - focus on functional feedback

## No Images
This is a pure utility interface with no hero section or marketing imagery. Visual interest comes from:
- Clean typography hierarchy
- Bank logos in selection grid
- QR code as focal point
- Status icons and feedback elements

## Accessibility
- High contrast ratios in both modes
- Clear focus indicators (ring-2 ring-primary)
- Semantic HTML structure
- ARIA labels for screen readers
- Keyboard navigation support
- Form validation feedback visible and announced