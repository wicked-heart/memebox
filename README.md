# 📦 MemeBox

> **"A jukebox for memes, viral sounds, and internet brainrot."**  
> A mobile-first audio streaming platform dedicated to internet culture, viral clips, movie dialogues, and reaction sounds.

---

## 🏗️ Architecture & Technology Stack

MemeBox is built as a **single-source-of-truth React application** wrapped in a native **Capacitor Android** container:

```
React (TypeScript + Vite + Tailwind CSS)
                   ↓
         Production Web Build (dist/)
                   ↓
           Capacitor Bridge
                   ↓
      Local Android WebView (Offline)
                   ↓
         Installable Android APK
```

- **Frontend Core:** React 18 + Vite + TypeScript
- **Styling & Design System:** Tailwind CSS + Custom Dark Liquid Neon Palette (`#0B0E14`, Cyber-Violet, Meme Flame)
- **Icons & Animations:** Lucide React + Framer Motion (animated sheets, sliders, tap states)
- **State Management:** Zustand (with local storage persistence for favorites, playlists, and recently played)
- **Routing:** React Router v6 (`HashRouter` for rock-solid local WebView & browser routing)
- **Audio Service:** Web Audio API sound synthesis + reactive simulated playback engine
- **Mobile Native Wrapper:** Capacitor 6 (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`, `@capacitor/status-bar`, `@capacitor/app`)
- **Android Target:** API 34 (Android 14) with minimum API 22 (Android 5.1+)

---

## 📱 Implemented Screens & Features

1. **Home (`/`)**
   - MemeBox identity with logo and instant **🎲 Chaos Shuffle** random player.
   - Dynamic humorous greetings ("Ready for some brainrot? 🧠", "What's cooking in Ohio? 🍳").
   - **Featured Mixes Carousel:** Wide gradient cards with quick play buttons.
   - **Vibe Check Quick Chips:** Fast filtering by audio mood.
   - **Trending Sounds (#1–#6):** Ranked audio cards with play counts, duration, and viral tags.
   - **Recently Played:** Horizontal scrollable history.
   - **Curated Collections:** Editorial playlists (*Certified Brainrot*, *Bollywood Madness*, *The Ultimate Bruh Collection*, *2 AM Thoughts*, etc.).

2. **Explore (`/explore`)**
   - Search bar shortcut.
   - **2-Column Category Grid:** 10 categories (*Brainrot*, *Indian Memes*, *Bollywood Dialogues*, *Hollywood Dialogues*, *Gaming*, *Cartoon Sounds*, *Reaction Sounds*, *Anime*, *Viral Reels*, *Random Chaos*).
   - Tapping any category filters the clips list below dynamically.

3. **Search (`/search`)**
   - Live local search filtering against track titles, categories, origins, and curated collections.
   - Quick-tap **Trending Searches** chips.
   - **Recent Searches History** with individual deletion and "Clear all".
   - Humorous empty state (`🗿 No memes found in this timeline`).

4. **Library (`/library`)**
   - **Liked Sounds Banner:** Real-time favorite tally with "Play All" button.
   - **Offline Ready Placeholder:** UI badge for pre-cached audio troll clips.
   - **User Playlists:** Custom user-created mixes with track counts and quick play.
   - **Filter Tabs:** Toggle between *All*, *Playlists*, *Liked Sounds*, and *Saved*.
   - **Create Playlist:** Inline or modal playlist creation.

5. **Playlist / Collection Details (`/playlist/:id`)**
   - Large artwork header with curator accreditation, description, and likes count.
   - **"Play All"** and **"Shuffle"** action buttons.
   - Full track list with ranks, direct play, and individual actions.

6. **Persistent Mini-Player (`MiniPlayer`)**
   - Docks smoothly above the bottom navigation whenever an audio clip is active.
   - Displays artwork, title, category, elapsed time, live progress bar, Play/Pause, and Skip Next.
   - Tapping expands the full-screen Now Playing screen.

7. **Mochy Music-Inspired Now Playing Screen (`NowPlayingModal`)**
   - Full-screen fluid modal with dynamic radial ambient lighting matching the playing track's accent color.
   - 280×280 hero artwork with tagline ribbon.
   - Interactive seek slider with live counter updates.
   - Tactile hero Play/Pause button, Previous, Next, Shuffle, and 3-stage Repeat mode (Off / All / One).
   - **Up Next Queue Drawer:** Slide-up bottom sheet showing upcoming queued tracks with instant jumping.
   - **Add to Mix:** Quick dialog to save the track to any custom playlist.

8. **Native Android Hardware Integration:**
   - **Safe Areas:** Configured for Android status bar and navigation gestures.
   - **Status Bar:** Dark themed (`#0B0E14`) using `@capacitor/status-bar`.
   - **Back Button:** Hardware back button collapses active modals (Queue, Now Playing, Add to Playlist) and navigates page history before exiting the app.

---

## 🗂️ Project Structure

```
memebox/
├── android/                         # Capacitor-generated native Android project
│   ├── app/
│   │   ├── src/main/
│   │   │   ├── AndroidManifest.xml
│   │   │   ├── java/com/memebox/app/MainActivity.java
│   │   │   └── assets/public/       # Bundled production web build (offline)
│   │   └── build.gradle
│   ├── build.gradle
│   ├── gradlew & gradlew.bat
│   └── gradle/wrapper/gradle-wrapper.jar
├── dist/                            # Production web build output
├── public/
│   └── logo.svg                     # Vector app icon
├── src/
│   ├── components/
│   │   ├── common/                  # MemeArtwork, TrackRow, CategoryCard, CollectionCard, Modals
│   │   ├── layout/                  # AppLayout, BottomNav
│   │   └── player/                  # MiniPlayer, NowPlayingModal, QueueDrawer
│   ├── data/
│   │   └── mockMemes.ts             # 20+ viral meme sounds, categories & collections
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── ExploreScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── LibraryScreen.tsx
│   │   └── PlaylistScreen.tsx
│   ├── services/
│   │   └── audioService.ts          # Playback & Web Audio API abstraction
│   ├── stores/
│   │   └── usePlayerStore.ts        # Zustand player & library store
│   ├── styles/
│   │   └── index.css                # Tailwind, safe area insets, custom slider
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   ├── App.tsx                      # Router & Android back-button listener
│   └── main.tsx
├── capacitor.config.ts              # Capacitor configuration
├── tailwind.config.js               # Theme tokens & neon colors
├── vite.config.ts
├── package.json
└── tsconfig.json
```

---

## 🚀 Development & Build Workflows

### 1. Run the Web Application (Local Development)
```bash
npm run dev
```
Opens Vite dev server on `http://localhost:3000/`.

### 2. Build the Production Web App & Sync with Android
```bash
# Builds web application into dist/ and syncs into android/app/src/main/assets/public/
npm run cap:build
```

### 3. Open in Android Studio
```bash
npm run cap:open
```
*Or open Android Studio manually and select the `c:\Users\Musamuraaz\Desktop\memebox\android` folder.*

---

## 📱 Generating an Installable Android APK

The `android/` directory is a complete, standard Gradle Android project configured with:
- **Application ID:** `com.memebox.app`
- **Application Name:** `MemeBox`

### Option A: Using Android Studio (Recommended)
1. Open Android Studio.
2. Click **Open** and select the `android` folder (`c:\Users\Musamuraaz\Desktop\memebox\android`).
3. Let Gradle sync dependencies.
4. From the top menu, select:
   **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
5. Android Studio will compile and output the debug APK to:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

### Option B: Using Gradle Command Line (Requires Android SDK & JDK 17)
Once Android SDK is configured in your environment (`ANDROID_HOME` pointing to your Android SDK directory):
```powershell
cd android
.\gradlew.bat assembleDebug
```
The resulting APK will be located at:
`android\app\build\outputs\apk\debug\app-debug.apk`.
