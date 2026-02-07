import { useRef, useState, useEffect, useCallback } from 'react';
import { PlaybackState } from '../types';

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playback, setPlayback] = useState<PlaybackState>({
    isPlaying: false,
    currentTrackId: null,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    isMuted: false,
    isShuffled: false,
  });

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;
    audio.volume = 0.7;

    const handleTimeUpdate = () => {
      setPlayback(prev => ({ ...prev, currentTime: audio.currentTime }));
    };

    const handleLoadedMetadata = () => {
      setPlayback(prev => ({ ...prev, duration: audio.duration }));
    };

    const handleEnded = () => {
      setPlayback(prev => ({ ...prev, isPlaying: false }));
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const loadTrack = useCallback((url: string, trackId: string) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.load();
      setPlayback(prev => ({
        ...prev,
        currentTrackId: trackId,
        currentTime: 0,
        duration: 0,
      }));
    }
  }, []);

  const play = useCallback(async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setPlayback(prev => ({ ...prev, isPlaying: true }));
      } catch (error) {
        console.error('Playback failed:', error);
      }
    }
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayback(prev => ({ ...prev, isPlaying: false }));
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setPlayback(prev => ({ ...prev, currentTime: time }));
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      setPlayback(prev => ({ ...prev, volume, isMuted: false }));
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      const newMuted = !audioRef.current.muted;
      audioRef.current.muted = newMuted;
      setPlayback(prev => ({ ...prev, isMuted: newMuted }));
    }
  }, []);

  return {
    audioRef,
    playback,
    setPlayback,
    loadTrack,
    play,
    pause,
    seekTo,
    setVolume,
    toggleMute,
  };
}
