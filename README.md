# Tab Navigation App

A simple Expo project with nested navigation using Expo Router.

## Features

- **Mobile (iOS/Android)**: Tab navigation with Home, More, and About screens
- **Web**: Stack navigation (no tabs) with the same screens accessible via header navigation

## Project Structure

```
app/
  _layout.tsx          # Root layout
  (tabs)/
    _layout.tsx        # Tab/Stack layout (conditional based on platform)
    index.tsx          # Home screen
    more.tsx           # More screen
    about.tsx          # About screen
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on specific platform:
```bash
npm run ios      # iOS
npm run android  # Android
npm run web      # Web
```

## Navigation

- **Mobile**: Uses bottom tab navigation
- **Web**: Uses stack navigation with header buttons (no tabs)

