import { usePlayer } from '../../context/PlayerContext';
import './Tonearm.css';

export function Tonearm() {
  const { playback } = usePlayer();

  return (
    <div className="tonearm-container">
      <div className="tonearm-pivot">
        <div className={`tonearm ${playback.isPlaying ? 'playing' : ''}`}>
          <div className="tonearm-head">
            <div className="cartridge"></div>
            <div className="stylus"></div>
          </div>
        </div>
      </div>
      <div className="tonearm-rest"></div>
    </div>
  );
}
