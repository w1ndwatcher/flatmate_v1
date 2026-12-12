---
name: ui-screen
description: Use when creating or changing any screen, UI component, navigation or animation.
---
## Style
- Elegant, minimal, simple.
- Colours: #E8A2A2 (primary), #A0C3D2 (secondary), #EAE0DA (background), #FFFFFF, #000000. Keep them in the theme file.
- Use black text on the three colours.
- Label every icon. Add short hints and placeholders to inputs.
- Prefer dropdowns, chips and sliders over typing. Show money in INR.
- Handle loading, empty and error states, and safe areas.

## Platform and navigation
- Use native UI patterns: Material Design on Android, Apple Human Interface Guidelines on iOS. Android ships first.
- Use Expo Router. Tabs: Discover, Matches, Profile.
- Icons: use expo-symbols, with SF Symbols on iOS and Material Symbols on Android.

## Swipe cards
- One large photo card at a time, with the next card slightly visible behind it.
- Show name, age, area, budget or rent, and compatibility score.
- Seekers have no place photos, so give their cards a clean profile layout.
- The card follows the finger and tilts as it moves.
- A "Like" or "Pass" label fades in with drag distance.
- Past about a third of the screen width, or on a fast flick, the card flies off. Otherwise it springs back.
- Tapping the sides of a photo changes photos. A "View profile" button opens details.
- Labelled Pass and Like buttons do the same as swiping.
- A mutual like shows a short match screen with "Start chat" and "Keep looking".

## Animation
- Use react-native-reanimated and react-native-gesture-handler.
- Keep effects subtle and smooth, and respect the reduce-motion setting.
- Use our own design. Do not copy Tinder's logo, colours or artwork.