# Modern React Native Framework 2025

This project is a clean, scalable, and production-ready architecture for React Native using Expo SDK 52+, TypeScript, NativeWind v4, and Zustand.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npx expo start
   ```

## 🏗 Architecture

### Folder Structure (`src/`)
- `app/`: **Expo Router** based navigation.
  - `(auth)/`: Public authentication routes (Login, Register).
  - `(tabs)/`: Protected main app routes (Home, Profile).
  - `_layout.tsx`: Root layout with **Auth Guard**.
- `features/`: Domain-based modules (e.g., `auth`, `products`).
  - Contains `store`, `components`, `hooks` specific to the feature.
- `services/`: Global services.
  - `api/`: **Axios** client with interceptors (Token injection, Error handling).
  - `storage.ts`: Abstraction over **SecureStore** (sensitive) and **MMKV** (fast).
- `store/`: Global state using **Zustand**.
- `components/ui/`: Reusable primitives (**NativeWind** styled).
  - `Button`, `Input`, `ScreenWrapper`.
- `config/`: Environment configuration.

## 🛠 Tech Stack
- **Core**: React Native 0.76 (Expo 52)
- **Language**: TypeScript
- **Navigation**: Expo Router v4 (File-based)
- **Styling**: NativeWind v4 (Tailwind CSS)
- **State**: Zustand (Store), React Query (Service state - recommended addition)
- **Storage**: MMKV + SecureStore
- **Network**: Axios

## 📝 Key Features implemented
- **Auth Flow**: Login, Logout, Persisted Session, Route Protection.
- **Theme System**: Dark/Light mode supported via NativeWind using `dark:` classes.
- **API Client**: Centralized Axios instance with interceptors.
- **Clean Code**: Aliases based imports (`@/components/...`).
