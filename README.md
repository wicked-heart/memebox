# 📦 MemeBox (Mobile Application - Phase 1)

> **"A jukebox for memes, viral sounds, and internet brainrot."**  
> A Spotify-like audio streaming mobile application dedicated entirely to memes, viral sounds, reaction clips, movie dialogues, and internet culture audio.

---

## 🎯 Architecture & Tech Stack

- **Platform:** Native Android (Mobile First)
- **UI Framework:** **Jetpack Compose** (Material 3 + Custom Liquid Neon Theme)
- **Language:** **Kotlin** (100%)
- **Target SDK:** Android 14 (API 34) | **Min SDK:** Android 8.0 (API 26)
- **State Management:** Android `ViewModel` + Kotlin `StateFlow` + Coroutines
- **Navigation:** Bottom Navigation + Persistent Mini-Player + Animated Full-Screen Modal (`NowPlayingScreen`)
- **Simulated Engine:** Real-time simulated audio progress ticker, seek scrubbing, queue sequencing, shuffle, repeat, like toggling, and custom user playlist creation.

---

## 🎨 Design Philosophy & Inspiration

MemeBox merges the strengths of both reference repositories:
1. **[BloomeeTunes](https://github.com/HemantKArya/BloomeeTunes):**
   - Clean, intuitive audio browsing and library organisation
   - Curated collections and playlist discovery flows
   - Persistent mini-player docked above bottom navigation
2. **[Mochy Music](https://github.com/realidkroo/Mochy-Music):**
   - Sleek Android Jetpack Compose liquid aesthetic
   - Immersive full-screen Now Playing experience with glowing ambient backdrops matching track accent colors
   - Modern curved geometry, tactile playback controls, and bottom sheets

### Visual Identity
- **Palette:** Deep Space Obsidian (`#0B0E14`), Slate Surfaces (`#131722`), Cyber Violet (`#8B5CF6`), Hot Meme Flame (`#FF5E3A`), Electric Cyan (`#00F5D4`).
- **Typography:** High-contrast sans-serif hierarchy with punchy tags and viral badges.

---

## 📱 Application Screens

### 1. Home Screen (`HomeScreen.kt`)
- **Branding & Header:** MemeBox logo, instant "Chaos Shuffle" random button, search shortcut.
- **Dynamic Greetings:** "Ready for some brainrot? 🧠", "What's cooking in Ohio? 🍳", "Your daily dose of chaos ⚡".
- **Featured Collections Carousel:** Wide gradient hero cards with instant play actions.
- **Quick Category Chips:** One-tap mood filters across Gen-Z, Classics, Reactions, Gaming, etc.
- **Trending Sounds (#1-#6):** Real-time ranked clips with play count, duration, like toggles.
- **Recently Played:** Horizontal scrollable history.
- **Curated Collections:** Editorial playlists crafted for maximum comedy.

### 2. Explore Screen (`ExploreScreen.kt`)
- Search prompt banner.
- **Category Grid:** 2-column cards with unique gradients and emoji identifiers (Brainrot, Classic Memes, Reaction Sounds, Gaming Sounds, Movie Dialogues, Cartoon & Anime, Viral Reels & TikTok, Random Chaos).
- **Category Sound Filtering:** Selecting a category isolates sounds belonging to that genre.
- **Trending Playlists Spotlight:** Quick cards to jump into curated soundscapes.

### 3. Search Screen (`SearchScreen.kt`)
- Interactive search field with instant clear.
- **Trending Searches:** Rapid chips for viral hits ("Vine Boom", "Emotional Damage", "Kasautii Zoom", etc.).
- **Recent Search History:** Memory with individual removals and "Clear all".
- **Instant Local Search:** Filters across track titles, categories, origins, descriptions, and playlists simultaneously.
- **Empty States:** Humorous meme-themed fallbacks when no items match.

### 4. Library Screen (`LibraryScreen.kt`)
- **Liked Sounds Banner:** Gradient card displaying liked tally with "Play All" action.
- **Offline Cache Placeholder:** UI badge indicating pre-cached troll clips.
- **User Playlists:** Custom created playlists with sound counters and play triggers.
- **Category Filter Tabs:** Fast switching between All, Playlists, Liked, and Saved bookmarks.
- **Create Playlist Dialog:** Modal for naming and creating new collections on the fly.

### 5. Now Playing Screen (`NowPlayingScreen.kt`)
- **Immersive Backdrops:** Dynamic vertical gradient derived from current track's accent tone.
- **Hero Artwork:** Large 290dp rounded card with subtle neon drop shadow and origin tagline.
- **Title & Origin:** Full title with play count and animated heart favorite toggle.
- **Progress Scrubber:** Draggable slider with real-time elapsed vs. total duration timers.
- **Tactile Playback Controls:** Glowing central Play/Pause hero button, Skip Previous, Skip Next, Shuffle toggle, and 3-stage Repeat mode (Off / All / One).
- **Up Next Queue Drawer:** Bottom sheet presenting upcoming queue items with instant jump.
- **Add to Mix:** Quick dialog trigger to save to user playlists.

### 6. Collection / Playlist Detail Screen (`CollectionDetailScreen.kt`)
- Header artwork banner with collection emoji, curator accreditation, description, and likes count.
- "Play All" and "Shuffle" prominent action buttons.
- Full track sequence with ranks, play triggers, durations, and action menus.

### 7. Persistent Mini-Player (`MiniPlayer.kt`)
- Floats seamlessly right above the Bottom Navigation Bar whenever an audio track is active.
- Displays thumbnail, title, category, elapsed time, play/pause toggle, skip next, and an animated progress bar.
- Tapping anywhere expands the full-screen Now Playing screen.

---

## 🗂️ Project Structure

```
memebox/
├── app/
│   ├── build.gradle.kts
│   ├── proguard-rules.pro
│   └── src/
│       └── main/
│           ├── AndroidManifest.xml
│           ├── java/com/memebox/app/
│           │   ├── MainActivity.kt
│           │   ├── MemeBoxApplication.kt
│           │   ├── data/
│           │   │   └── MockMemeData.kt
│           │   ├── model/
│           │   │   ├── MemeCategory.kt
│           │   │   ├── MemeCollection.kt
│           │   │   ├── MemeTrack.kt
│           │   │   └── PlaybackState.kt
│           │   ├── navigation/
│           │   │   └── Screen.kt
│           │   ├── ui/
│           │   │   ├── components/
│           │   │   │   ├── AddToPlaylistDialog.kt
│           │   │   │   ├── BottomNavBar.kt
│           │   │   │   ├── CategoryCard.kt
│           │   │   │   ├── CollectionCard.kt
│           │   │   │   ├── FeaturedCarousel.kt
│           │   │   │   ├── MemeArtwork.kt
│           │   │   │   ├── MiniPlayer.kt
│           │   │   │   ├── SectionHeader.kt
│           │   │   │   └── TrackListItem.kt
│           │   │   ├── screens/
│           │   │   │   ├── CollectionDetailScreen.kt
│           │   │   │   ├── ExploreScreen.kt
│           │   │   │   ├── HomeScreen.kt
│           │   │   │   ├── LibraryScreen.kt
│           │   │   │   ├── MainContainerScreen.kt
│           │   │   │   ├── NowPlayingScreen.kt
│           │   │   │   └── SearchScreen.kt
│           │   │   └── theme/
│           │   │       ├── Color.kt
│           │   │       ├── Shape.kt
│           │   │       ├── Theme.kt
│           │   │       └── Type.kt
│           │   └── viewmodel/
│           │       └── MemeBoxViewModel.kt
│           └── res/
│               ├── drawable/
│               │   ├── ic_launcher_background.xml
│               │   └── ic_launcher_foreground.xml
│               └── values/
│                   ├── colors.xml
│                   ├── strings.xml
│                   └── themes.xml
├── build.gradle.kts
├── settings.gradle.kts
├── gradle.properties
├── gradlew
├── gradlew.bat
└── gradle/wrapper/gradle-wrapper.properties
```

---

## 🚀 How to Run & Build

1. **Android Studio:**
   - Open Android Studio -> Select **Open an Existing Project** -> Navigate to `c:\Users\Musamuraaz\Desktop\memebox`.
   - Wait for Gradle sync to index dependencies.
   - Run on an Android Emulator (API 26+) or a connected physical Android device.

2. **Command Line (Gradle):**
   ```bash
   # Assemble Debug APK
   ./gradlew assembleDebug

   # Install directly to connected device
   ./gradlew installDebug
   ```

---

## 🔮 Phase 2 Roadmap (Future Scope)
- Real audio streaming infrastructure via ExoPlayer / Media3 (`androidx.media3.exoplayer`).
- Audio waveform visualizer.
- Custom soundboard pad mode.
- Local audio file importing and custom meme sound clipping tool.

