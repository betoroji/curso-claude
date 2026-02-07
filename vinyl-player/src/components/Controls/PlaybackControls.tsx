import { usePlayer } from '../../context/PlayerContext';
import './PlaybackControls.css';

export function PlaybackControls() {
  const { playback, togglePlay, nextTrack, previousTrack, toggleShuffle, playlist } = usePlayer();
  const hasTrack = playlist.tracks.length > 0;

  return (
    <div className="playback-controls">
      <button
        className={`control-btn shuffle-btn ${playback.isShuffled ? 'active' : ''}`}
        onClick={toggleShuffle}
        disabled={!hasTrack}
        title="Shuffle"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
        </svg>
      </button>

      <button
        className="control-btn prev-btn"
        onClick={previousTrack}
        disabled={!hasTrack}
        title="Previous"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
        </svg>
      </button>

      <button
        className="control-btn play-btn"
        onClick={togglePlay}
        disabled={!hasTrack}
        title={playback.isPlaying ? 'Pause' : 'Play'}
      >
        {playback.isPlaying ? (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        )}
      </button>

      <button
        className="control-btn next-btn"
        onClick={nextTrack}
        disabled={!hasTrack}
        title="Next"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
        </svg>
      </button>
    </div>
  );
}
