# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # TypeScript check + production build
npm run preview  # Preview production build
```

## Architecture

Vinyl Player is a React music player with a turntable aesthetic. Built with React 18, TypeScript, and Vite.

### State Management

All player state flows through `PlayerContext` (`src/context/PlayerContext.tsx`), which composes two hooks:
- **useAudioPlayer**: Manages HTML5 Audio element, playback state, volume, seeking
- **usePlaylist**: Manages track list, shuffle, track navigation

Components access state via the `usePlayer()` hook.

### Key Types (`src/types/index.ts`)

- `Track`: Audio file metadata (id, name, file, url, duration)
- `PlaybackState`: Current playback info (isPlaying, currentTime, volume, etc.)
- `PlaylistState`: Track list and current index
- `PlayerContextType`: All actions exposed by the context

### Component Structure

- **Turntable/**: Visual turntable with spinning vinyl disc and animated tonearm
- **Controls/**: PlaybackControls (play/pause/skip), ProgressBar (seek), VolumeControl
- **Playlist/**: Track list display and FileUploader for adding local audio files

Each component has its own `.tsx` and `.css` file. Styles use CSS with flexbox layouts.

### Audio Handling

Audio files are loaded via `URL.createObjectURL()` from user-uploaded files. The `useAudioPlayer` hook wraps the native Audio API and syncs playback state to React.
