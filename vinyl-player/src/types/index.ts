export interface Track {
  id: string;
  name: string;
  file: File;
  url: string;
  duration: number;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTrackId: string | null;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffled: boolean;
}

export interface PlaylistState {
  tracks: Track[];
  originalOrder: Track[];
  currentIndex: number;
}

export interface PlayerContextType {
  playback: PlaybackState;
  playlist: PlaylistState;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  addTracks: (files: FileList) => void;
  removeTrack: (id: string) => void;
  playTrack: (id: string) => void;
}
