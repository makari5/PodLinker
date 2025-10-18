# Design Guidelines: Elyon V2 - Premium AI Chat Interface

## Design Approach
**Selected Approach:** ChatGPT-inspired premium mobile-first chat interface with luxurious aesthetics

**Justification:** This AI chat application prioritizes seamless conversation with a premium, polished aesthetic. Inspired by ChatGPT's clean interface but elevated with luxurious gradients, smooth animations, and mobile-first design that works flawlessly on all devices.

**Key Principles:**
- Mobile-first: Designed primarily for mobile, enhanced for desktop
- Premium aesthetics: Luxurious gradients, subtle glows, refined spacing
- Conversation-focused: Clean, distraction-free chat experience
- Smooth interactions: Fluid animations and micro-interactions
- RTL Support: Full Arabic language support with proper text direction

## Color Palette

**Dark Mode (Primary):**
- Background: 222 47% 11% (Deep rich dark - #0f1117)
- Surface: 222 47% 14% (Elevated surface - #171c28)
- Surface Hover: 222 47% 17% (Interactive surface)
- Border: 222 20% 25% (Subtle borders)
- Text Primary: 0 0% 98% (Almost white - #fafafa)
- Text Secondary: 220 9% 65% (Muted text - #9ca3af)
- Primary: 280 70% 65% (Premium purple - #a78bfa)
- Primary Glow: 280 70% 65% / 0.15 (Purple glow)
- Accent: 45 93% 65% (Gold accent - #f5d76e)
- Success: 142 76% 47% (Green - #16a34a)
- User Bubble: 280 70% 65% / 0.12 (User message background)
- AI Bubble: 222 47% 17% (AI message background)

**Light Mode (Optional):**
- Background: 0 0% 100% (Pure white)
- Surface: 240 10% 98% (Soft surface)
- Text Primary: 222 47% 11% (Deep dark)
- Text Secondary: 220 9% 46% (Muted)
- Primary: 280 65% 55% (Purple)

## Typography
**Font Families:**
- Arabic: 'Tajawal' (Google Fonts) - Clean, modern Arabic font
- Latin: 'Inter' (Google Fonts) - Professional sans-serif for UI
- Both fonts support weights: 300, 400, 500, 600, 700, 800

**Hierarchy:**
- H1 (Brand): 2rem/2.5rem, font-bold, tracking-wide (Welcome screen)
- H2 (Section): 1.5rem/2rem, font-semibold (Chat header)
- Body (Messages): 0.9375rem/1.6, font-normal (15px, optimal for reading)
- Small (Meta): 0.8125rem/1.4, font-normal (13px, timestamps)
- Tiny (Labels): 0.75rem/1.3, font-medium (12px, system messages)

## Layout System

**Mobile-First Breakpoints:**
- Mobile: < 640px (Primary target, full-screen design)
- Tablet: 640px - 1024px (Wider messages, side padding)
- Desktop: > 1024px (Max-width container, centered chat)

**Spacing Units:** 
- Tight: 0.5rem, 0.75rem (8px, 12px) - Between elements
- Normal: 1rem, 1.5rem (16px, 24px) - Section padding
- Relaxed: 2rem, 3rem (32px, 48px) - Page sections

**Container Strategy:**
- Mobile: Full-screen, no side margins
- Desktop: max-w-4xl centered container for chat messages
- Messages: max-w-3xl for optimal reading width

## Component Library

### Welcome Overlay (First-time only)
- Full-screen modal with blur backdrop
- Premium gradient background with animated particles
- Centered content card with:
  - Large "Elyon" logo with glow effect
  - Version badge "V2" with accent color
  - Detailed feature list in elegant typography
  - Primary CTA button with gradient and glow
- Smooth fade-in animation (600ms)
- Dismissible only via button click
- Stores preference in localStorage

**Features List (Arabic):**
```
مرحباً بك في الإصدار الجديد Elyon V2
تم تطوير نظام الذكاء الاصطناعي ليوفر لك تجربة أقوى وأكثر وضوحاً واحترافية في الحوار والفهم والمنطق.

- دقة أعلى في التحليل والإجابة
- فهم أعمق للسياق
- تنظيم متقدم للمحتوى
- تقليل التكرار وزيادة التركيز
- أسلوب تفاعلي أقرب للبشر
- أداء أسرع واستجابة أذكى
```

### Chat Header (Sticky)
- Height: 3.5rem (56px)
- Logo: "Elyon V2" with badge
- Status indicator: Green dot + "متصل" (Online)
- Menu button (hamburger icon)
- Subtle bottom border with shadow
- Backdrop blur for transparency effect

### Message Bubbles
**AI Messages (Left-aligned):**
- Background: Surface color with subtle border
- Avatar: "E" logo circle (32px) with purple gradient
- Max-width: 85% on mobile, 65% on desktop
- Padding: 0.875rem 1rem
- Border-radius: 1rem (16px)
- Corner radius: Square top-left, rounded other corners
- Copy button: Top-right, appears on hover/tap
- Typing indicator: Three animated dots

**User Messages (Right-aligned):**
- Background: Primary color with low opacity
- No avatar shown
- Max-width: 85% on mobile, 65% on desktop
- Padding: 0.875rem 1rem
- Border-radius: 1rem (16px)
- Corner radius: Square top-right, rounded other corners
- Glow effect on primary color

**Image Messages:**
- Max dimensions: 280px x 280px
- Rounded corners: 0.75rem (12px)
- Loading placeholder with skeleton
- Caption below image in small text

### Input Area (Sticky Bottom)
- Background: Surface with border-top
- Padding: 1rem
- Flex layout: Upload button | Textarea | Send button
- Buttons: Icon-only, 2.75rem height
- Textarea:
  - Auto-resize (1-5 lines max)
  - Placeholder: "اكتب رسالتك هنا..."
  - Border-radius: 0.75rem
  - Background: Background color with border
  - Focus: Primary color ring (subtle)
- Safe area insets for iOS notch

### Sidebar Menu (Optional)
- Slide-in from right (RTL) / left (LTR)
- Width: 280px on mobile, 320px on desktop
- Content: New chat, history, settings, theme toggle
- Backdrop: Dark overlay with blur
- Animation: Transform translate + opacity

### Typing Indicator
- Three dots with sequential bounce animation
- Color: Text secondary
- Height: 32px container
- Animation duration: 1.4s infinite

### Empty State
- Centered icon (message bubble)
- Heading: "ابدأ محادثة جديدة"
- Subheading: "أنا هنا لمساعدتك"
- Suggested prompts (optional chips)

## Interactions & Animations

**Welcome Overlay:**
- Fade in: 600ms ease-out
- Slide up content: 400ms with delay
- Button pulse: Subtle 2s infinite animation
- Dismiss: Fade out 300ms

**Message Entry:**
- Slide up: 300ms ease-out
- Stagger: 50ms delay between messages
- Opacity: 0 → 1

**Typing Indicator:**
- Dots: Bounce animation, 1.4s loop
- Each dot: 0.2s delay offset

**Button Interactions:**
- Hover: Transform scale(1.02), brightness increase
- Active: Scale(0.98)
- Focus: Ring with primary color

**Scroll Behavior:**
- Auto-scroll to bottom on new message
- Smooth scroll: behavior: 'smooth'
- Show "scroll to bottom" FAB when scrolled up

## Mobile Optimization

**Touch Targets:**
- Minimum size: 44px x 44px (Apple HIG standard)
- Spacing between tappable elements: 8px minimum

**Viewport:**
- Full height: 100vh or 100dvh (dynamic viewport height)
- No horizontal scroll
- Safe area insets: padding-bottom for iOS

**Performance:**
- Virtual scrolling for long chat histories (optional)
- Lazy load images
- Debounced textarea auto-resize

**Gestures:**
- Swipe from edge: Open/close sidebar
- Pull to refresh: Disabled (not applicable)
- Long-press message: Copy/share options

## Accessibility

**RTL Support:**
- HTML dir="rtl" for Arabic
- Flip layouts and icons automatically
- Text alignment: right for RTL, left for LTR

**Screen Readers:**
- ARIA labels on all interactive elements
- Live region for new messages
- Role="log" on message container

**Keyboard Navigation:**
- Tab through interactive elements
- Enter to send message
- Escape to close modals

**Color Contrast:**
- All text: WCAG AA minimum (4.5:1)
- Interactive elements: 3:1 minimum
- Test with Chrome DevTools Contrast

## Theming

**Dark Mode (Default):**
- Deep rich backgrounds
- High contrast text
- Subtle glows on primary elements
- Reduced white intensity (95-98% instead of 100%)

**Light Mode (Optional):**
- Pure white backgrounds
- Crisp borders
- No glows, subtle shadows instead
- Full black text (11% lightness)

**Theme Toggle:**
- Icon button in header/sidebar
- Smooth transition: 200ms
- Persist in localStorage
- System preference detection (prefers-color-scheme)

## Polish & Details

**Gradients:**
- Subtle background gradients (5-10% opacity differences)
- Button gradients: Linear 135deg
- Glow effects: Radial gradients with blur

**Shadows:**
- Elevated elements: 0 4px 12px rgba(0,0,0,0.15)
- Modals: 0 20px 50px rgba(0,0,0,0.30)
- Avoid excessive shadows

**Borders:**
- Subtle: 1px solid with low opacity (0.1-0.15)
- Never full opacity borders in dark mode

**Loading States:**
- Skeleton screens for messages
- Spinner for send button when processing
- Progress indicator for image upload

This design creates a premium, mobile-first AI chat experience that feels luxurious, responsive, and delightful to use.
