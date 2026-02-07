import React, { createContext, useContext, useCallback, useEffect } from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { usePlaylist } from '../hooks/usePlaylist';
import { PlayerContextType } from '../types';

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const {
    playback,
    setPlayback,
    loadTrack,
    play,
    pause,
    seekTo,
    setVolume,
    toggleMute,
    audioRef,
  } = useAudioPlayer();

  const {
    playlist,
    addTracks: addTracksToPlaylist,
    removeTrack,
    setCurrentIndex,
    shuffle,
    getNextIndex,
    getPreviousIndex,
  } = usePlaylist();

  useEffect(() => {
    const track = playlist.tracks[playlist.currentIndex];
    if (track) {
      loadTrack(track.url, track.id);
    }
  }, [playlist.currentIndex, loadTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (playlist.tracks.length > 1) {
        const nextIdx = getNextIndex(playlist.currentIndex, playlist.tracks.length);
        setCurrentIndex(nextIdx);
        setTimeout(() => play(), 100);
      } else {
        setPlayback(prev => ({ ...prev, isPlaying: false }));
      }
    };

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [playlist.currentIndex, playlist.tracks.length, getNextIndex, setCurrentIndex, play, setPlayback, audioRef]);

  const togglePlay = useCallback(() => {
    if (playback.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [playback.isPlaying, play, pause]);

  const nextTrack = useCallback(() => {
    if (playlist.tracks.length === 0) return;
    const nextIdx = getNextIndex(playlist.currentIndex, playlist.tracks.length);
    setCurrentIndex(nextIdx);
    setTimeout(() => play(), 100);
  }, [playlist.currentIndex, playlist.tracks.length, getNextIndex, setCurrentIndex, play]);

  const previousTrack = useCallback(() => {
    if (playlist.tracks.length === 0) return;

    if (playback.currentTime > 3) {
      seekTo(0);
      return;
    }

    const prevIdx = getPreviousIndex(playlist.currentIndex, playlist.tracks.length);
    setCurrentIndex(prevIdx);
    setTimeout(() => play(), 100);
  }, [playlist.currentIndex, playlist.tracks.length, playback.currentTime, getPreviousIndex, setCurrentIndex, play, seekTo]);

  const toggleShuffle = useCallback(() => {
    const newShuffled = !playback.isShuffled;
    setPlayback(prev => ({ ...prev, isShuffled: newShuffled }));
    shuffle(newShuffled);
  }, [playback.isShuffled, setPlayback, shuffle]);

  const addTracks = useCallback(async (files: FileList) => {
    const newTracks = await addTracksToPlaylist(files);

    if (playlist.currentIndex === -1 && newTracks.length > 0) {
      setCurrentIndex(0);
    }
  }, [addTracksToPlaylist, playlist.currentIndex, setCurrentIndex]);

  const playTrack = useCallback((id: string) => {
    const index = playlist.tracks.findIndex(t => t.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
      setTimeout(() => play(), 100);
    }
  }, [playlist.tracks, setCurrentIndex, play]);

  const value: PlayerContextType = {
    playback,
    playlist,
    play,
    pause,
    togglePlay,
    nextTrack,
    previousTrack,
    seekTo,
    setVolume,
    toggleMute,
    toggleShuffle,
    addTracks,
    removeTrack,
    playTrack,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
