# Stream Pilot 🎬

AI-powered chat assistant for live shopping sellers. Stream Pilot helps you respond to viewer questions in real-time during live streams.

## Features

- **Smart AI Responses**: AI suggests contextual replies based on your products and FAQs
- **Product Catalog**: Manage your products with descriptions, pricing, and availability
- **FAQ Templates**: Pre-define common Q&A pairs for faster responses
- **Mock Stream Mode**: Demo mode with simulated chat (real TikTok integration coming soon)
- **Dark Theme**: Beautiful dark UI optimized for streaming

## Tech Stack

- **Frontend**: Expo (React Native) with Expo Router
- **Backend**: Supabase (PostgreSQL + Auth + Edge Functions)
- **AI**: Groq (Llama 3.1 70B) - free tier
- **State Management**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or Expo Go app)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

### Running on Device

- **iOS Simulator**: Press `i` in terminal
- **Android Emulator**: Press `a` in terminal
- **Physical Device**: Scan QR code with Expo Go app

## Project Structure

```
StreamPilot/
├── app/                    # Expo Router screens
│   ├── (auth)/            # Auth screens
│   ├── (tabs)/            # Main tab navigation
│   └── stream/            # Live stream mode
├── components/
│   ├── ui/                # Reusable UI components
│   └── features/          # Feature-specific components
├── constants/             # Design tokens & config
├── hooks/                 # Custom React hooks
├── lib/                   # Supabase client
├── stores/                # Zustand stores
└── types/                 # TypeScript types
```

## Design System

The app uses a modular design system with separate files for:
- Colors (`constants/colors.ts`)
- Typography (`constants/typography.ts`)
- Spacing (`constants/spacing.ts`)
- Border Radius (`constants/radius.ts`)
- Shadows (`constants/shadows.ts`)
- Layout (`constants/layout.ts`)

## Environment

Supabase project is pre-configured. To use your own:
1. Create a Supabase project
2. Update `constants/config.ts` with your credentials
3. Run the database migrations

## License

MIT
