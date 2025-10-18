# Design Guidelines: Podcast Appointment Booking Platform

## Design Approach
**Selected Approach:** Material Design System with booking platform inspiration (Calendly, Cal.com)

**Justification:** This utility-focused application prioritizes efficient appointment scheduling while maintaining the creative energy of podcast culture. Material Design provides robust form and data handling with visual feedback systems ideal for real-time chat.

**Key Principles:**
- Clarity over decoration: Every element serves the booking journey
- Immediate feedback: Visual confirmation of all user actions
- Conversational tone: Make scheduling feel personal, not transactional

## Color Palette

**Light Mode:**
- Primary: 280 65% 55% (Podcast purple - energetic yet professional)
- Primary Variant: 280 60% 45% (Deeper purple for emphasis)
- Background: 240 10% 98% (Soft warm white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 240 15% 15% (Rich charcoal)
- Text Secondary: 240 10% 45% (Muted slate)
- Success: 145 65% 45% (Confirmed bookings)
- Border: 240 10% 88% (Subtle divisions)

**Dark Mode:**
- Primary: 280 70% 65% (Brighter purple for contrast)
- Primary Variant: 280 65% 55%
- Background: 240 15% 10% (Deep navy-black)
- Surface: 240 12% 15% (Elevated cards)
- Text Primary: 240 5% 95% (Soft white)
- Text Secondary: 240 8% 65% (Muted gray)
- Border: 240 10% 25%

## Typography
**Font Families:**
- Primary: 'Inter' (Google Fonts) - Clean, modern sans-serif for UI
- Accent: 'Outfit' (Google Fonts) - Rounded headers for friendly podcast vibe

**Hierarchy:**
- H1: 2.5rem/3rem, font-bold, Outfit (Hero sections)
- H2: 2rem/2.5rem, font-semibold, Outfit (Section headers)
- H3: 1.5rem/2rem, font-semibold, Inter (Card titles)
- Body: 1rem/1.5rem, font-normal, Inter
- Small: 0.875rem/1.25rem, font-normal, Inter (Metadata, timestamps)
- Button: 1rem, font-medium, Inter

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16, 20 (e.g., p-4, m-8, gap-6)

**Container Strategy:**
- Full-width sections with max-w-7xl inner containers
- Form/booking content: max-w-4xl for focused experience
- Chat interface: Fixed width sidebar (w-96) or mobile overlay

**Grid Patterns:**
- Calendar: 7-column grid for days
- Time slots: Single column stacked for clarity
- Dashboard: 2-column on desktop (upcoming/past), single on mobile

## Component Library

**Navigation:**
- Sticky header with logo, main nav, user avatar/login
- Primary CTA: "Book Appointment" button (always visible)
- Mobile: Hamburger menu with slide-out drawer

**Hero Section:**
- Image: Wide podcast studio/microphone setup with warm lighting (16:9 aspect, subtle overlay)
- Centered headline + subheadline over image
- Primary CTA: "Schedule Your Appointment"
- Secondary element: "4,500+ appointments booked" trust indicator
- Height: 70vh to leave content hint visible

**Booking Calendar:**
- Month/week view toggle tabs
- Available slots: Solid primary color background with white text
- Unavailable: Light gray with strikethrough
- Selected: Primary color with checkmark icon (Heroicons)
- Hover states: Subtle scale (scale-105) and shadow

**Time Slot Selection:**
- Chip-style buttons in 2-3 column grid
- Display: "2:00 PM - 3:00 PM EST"
- Icon: Clock (Heroicons) preceding time
- Active state: Filled primary background

**Appointment Cards:**
- Surface background with border
- Header: Podcast topic + date/time
- Body: Participant info, status badge
- Footer: Action buttons (Cancel, Reschedule, Join)
- Status badges: Success (confirmed), warning (pending), gray (past)

**Live Chat Interface:**
- Fixed bottom-right bubble (60px diameter, primary color, message icon)
- Expands to 400px x 600px panel with smooth transition
- Message bubbles: User (primary, right-aligned) / Support (surface, left-aligned)
- Typing indicator: Three animated dots
- Input: Sticky bottom with send button
- Auto-scroll to latest message

**Form Elements:**
- Input fields: Border-2, rounded-lg, focus ring (ring-2 ring-primary)
- Labels: Above input, font-medium, text-sm
- Helper text: Below input, text-xs, text-secondary
- Error states: Red border, error icon, error message
- Dark mode: Maintain input background contrast

**Buttons:**
- Primary: bg-primary, text-white, rounded-lg, px-6 py-3, hover:shadow-lg
- Secondary: border-2 border-primary, text-primary, bg-transparent
- Outline on images: Blur background (backdrop-blur-sm bg-white/20)
- Icons: Heroicons, 20px size, inline with text

**Trust Indicators:**
- Testimonial cards: 2-column grid, avatar + quote + name/role
- Stats row: 3-4 columns (appointments booked, avg rating, response time)
- Security badges: SSL, privacy policy links in footer

## Images

**Hero Image:**
- Large hero image: YES
- Type: Professional podcast recording studio or host with microphone
- Treatment: Subtle dark gradient overlay (from bottom: rgba(0,0,0,0.4))
- Position: Background, center-cover
- Alt: "Professional podcast recording environment"

**Supporting Images:**
- Feature section: 3 images showing booking flow steps (calendar, confirmation, chat)
- About section: Team photo or single podcaster at work
- All images: Rounded corners (rounded-xl), subtle shadow

## Accessibility & Interaction

**Dark Mode:**
- Toggle in header (sun/moon icon)
- Consistent implementation across all form inputs, chat, calendar
- Maintain WCAG AA contrast ratios

**Animations:**
- Use sparingly: Chat bubble expansion, calendar date selection
- Micro-interactions: Button hover lift (translateY(-2px))
- Page transitions: None (instant navigation for booking urgency)

**Responsive Breakpoints:**
- Mobile: Stack all columns, full-width calendar
- Tablet: 2-column layouts, side-by-side booking flow
- Desktop: Multi-column dashboard, persistent chat sidebar option

This design creates a professional, efficient booking experience that respects users' time while maintaining the creative energy of podcast culture.