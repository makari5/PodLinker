# Elyon V2 - Premium AI Chat Application

## Overview
Elyon V2 is a premium, mobile-first AI chat application inspired by ChatGPT with luxurious aesthetics and smooth animations. Built with React, Express, and WebSocket for real-time communication.

## Project Structure

### Frontend (React + TypeScript + Tailwind CSS)
- **Theme**: ChatGPT-inspired premium dark/light mode
- **Mobile-First**: Optimized for mobile devices (100% responsive)
- **RTL Support**: Full Arabic language support
- **Components**:
  - `WelcomeOverlay`: First-time welcome screen with Elyon V2 introduction
  - `ChatHeader`: Sticky header with branding, status, and theme toggle
  - `MessageBubble`: AI and user message bubbles with copy functionality
  - `ChatInput`: Multi-line textarea with image upload support
  - `TypingIndicator`: Animated typing indicator (three dots)
  - `EmptyState`: Welcome screen with suggested prompts
  - `SidebarMenu`: Slide-in menu for navigation and settings
  - `ThemeProvider`: Dark/light mode management

### Backend (Express + WebSocket)
- **Real-time Chat**: WebSocket server for instant messaging
- **Image Upload**: Multer-based image handling
- **In-Memory Storage**: Fast, robust data persistence for prototyping
- **API Routes**:
  - `GET /api/messages` - Fetch all messages
  - `POST /api/messages` - Create new message
  - `DELETE /api/messages` - Clear chat history
  - `POST /api/upload-image` - Upload images
  - `GET /api/preferences` - Get user preferences
  - `POST /api/preferences` - Update preferences
  - `WS /ws` - WebSocket connection for real-time updates

### Data Schema
```typescript
Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  imageUrl?: string
  timestamp: Date
}

UserPreferences {
  id: string
  hasSeenWelcome: boolean
  theme: 'dark' | 'light'
}
```

## Design System

### Color Palette (Dark Mode - Default)
- Background: Deep rich dark (#0f1117)
- Surface: Elevated surface (#171c28)
- Primary: Premium purple (#a78bfa)
- Accent: Gold accent (#f5d76e)
- Text: Almost white (#fafafa)
- Muted: Gray text (#9ca3af)

### Typography
- Arabic: Tajawal (Google Fonts)
- Latin: Inter (Google Fonts)
- Message text: 15px for optimal readability
- RTL layout for Arabic content

### Animations
- Welcome overlay: Fade + slide up (600ms)
- Message entry: Slide up with stagger (300ms)
- Typing indicator: Sequential bounce (1.4s loop)
- Button interactions: Scale + brightness transitions

## Key Features

1. **Premium Welcome Experience**
   - Full-screen overlay on first visit
   - Animated feature list in Arabic
   - Gradient CTA button with glow effect
   - Stored in localStorage to show once

2. **Mobile-Optimized Chat**
   - 100% mobile-friendly (primary target)
   - Touch-optimized buttons (44px minimum)
   - Auto-resizing textarea (1-5 lines)
   - Safe area insets for iOS notch
   - Smooth scroll to latest message

3. **Rich Message Support**
   - Text messages with RTL support
   - Image attachments with preview
   - Copy to clipboard functionality
   - Timestamps in Arabic format

4. **Real-time Features**
   - WebSocket for instant messaging
   - Typing indicator animation
   - Live status indicator (green dot)
   - Auto-scroll on new messages

5. **Theme System**
   - Dark mode (default, premium aesthetics)
   - Light mode (optional, clean design)
   - Smooth transitions (200ms)
   - Persisted in localStorage

## Development Notes

### Recent Changes
- Built complete mobile-first chat interface
- Implemented ChatGPT-inspired premium design
- Added Arabic RTL support throughout
- Created welcome overlay with Elyon V2 message
- Integrated WebSocket for real-time chat
- Added image upload functionality
- Implemented theme switching (dark/light)

### User Preferences
- Welcome screen shown only once
- Theme preference stored locally
- Chat history persisted in memory

### Mobile Optimization
- Viewport: 100dvh for dynamic height
- No horizontal scroll
- Touch targets: 44px minimum
- Safe area padding for iOS
- Responsive breakpoints:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

## Next Steps (Future Enhancements)
- Add AI integration (OpenAI, Gemini, etc.)
- Implement chat history persistence (database)
- Add voice message support
- Multi-language support beyond Arabic
- Chat export functionality
- User authentication system

## Technical Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js, WebSocket (ws), Multer
- **State**: TanStack Query (React Query)
- **Styling**: Shadcn UI components, Custom animations
- **Storage**: In-memory (MemStorage) for MVP
