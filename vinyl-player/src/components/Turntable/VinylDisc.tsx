import { usePlayer } from '../../context/PlayerContext';
import './VinylDisc.css';

export function VinylDisc() {
  const { playback, playlist } = usePlayer();
  const currentTrack = playlist.tracks[playlist.currentIndex];

  return (
    <div className={`vinyl-disc ${playback.isPlaying ? 'playing' : ''}`}>
      <div className="vinyl-grooves"></div>
      <div className="vinyl-label">
        <div className="label-text">
          {currentTrack ? currentTrack.name : 'No Track'}
        </div>
        <div className="spindle"></div>
      </div>
      <div className="vinyl-shine"></div>
    </div>
  );
}
