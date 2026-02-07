import { useState, useCallback } from 'react';
import { Track, PlaylistState } from '../types';
import { shuffleArray } from '../utils/formatTime';

export function usePlaylist() {
  const [playlist, setPlaylist] = useState<PlaylistState>({
    tracks: [],
    originalOrder: [],
    currentIndex: -1,
  });

  const addTracks = useCallback(async (files: FileList): Promise<Track[]> => {
    const newTracks: Track[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('audio/')) continue;

      const track: Track = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name.replace(/\.[^/.]+$/, ''),
        file,
        url: URL.createObjectURL(file),
        duration: 0,
      };

      newTracks.push(track);
    }

    setPlaylist(prev => ({
      ...prev,
      tracks: [...prev.tracks, ...newTracks],
      originalOrder: [...prev.originalOrder, ...newTracks],
    }));

    return newTracks;
  }, []);

  const removeTrack = useCallback((id: string) => {
    setPlaylist(prev => {
      const track = prev.tracks.find(t => t.id === id);
      if (track) {
        URL.revokeObjectURL(track.url);
      }

      const newTracks = prev.tracks.filter(t => t.id !== id);
      const newOriginal = prev.originalOrder.filter(t => t.id !== id);

      const removedIndex = prev.tracks.findIndex(t => t.id === id);
      let newIndex = prev.currentIndex;
      if (removedIndex <= prev.currentIndex && prev.currentIndex > 0) {
        newIndex--;
      }
      if (newTracks.length === 0) {
        newIndex = -1;
      }

      return {
        tracks: newTracks,
        originalOrder: newOriginal,
        currentIndex: newIndex,
      };
    });
  }, []);

  const setCurrentIndex = useCallback((index: number) => {
    setPlaylist(prev => ({ ...prev, currentIndex: index }));
  }, []);

  const shuffle = useCallback((shouldShuffle: boolean) => {
    setPlaylist(prev => {
      if (shouldShuffle) {
        const currentTrack = prev.tracks[prev.currentIndex];
        const otherTracks = prev.tracks.filter((_, i) => i !== prev.currentIndex);
        const shuffled = shuffleArray(otherTracks);

        const newTracks = currentTrack
          ? [currentTrack, ...shuffled]
          : shuffled;

        return {
          ...prev,
          tracks: newTracks,
          currentIndex: currentTrack ? 0 : prev.currentIndex,
        };
      } else {
        const currentTrack = prev.tracks[prev.currentIndex];
        const newIndex = currentTrack
          ? prev.originalOrder.findIndex(t => t.id === currentTrack.id)
          : 0;

        return {
          ...prev,
          tracks: [...prev.originalOrder],
          currentIndex: newIndex,
        };
      }
    });
  }, []);

  const getNextIndex = useCallback((current: number, total: number): number => {
    return (current + 1) % total;
  }, []);

  const getPreviousIndex = useCallback((current: number, total: number): number => {
    return current === 0 ? total - 1 : current - 1;
  }, []);

  return {
    playlist,
    addTracks,
    removeTrack,
    setCurrentIndex,
    shuffle,
    getNextIndex,
    getPreviousIndex,
  };
}
