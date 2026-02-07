import { useRef, MouseEvent } from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { formatTime } from '../../utils/formatTime';
import './ProgressBar.css';

export function ProgressBar() {
  const { playback, seekTo } = usePlayer();
  const progressRef = useRef<HTMLDivElement>(null);

  const progress = playback.duration > 0
    ? (playback.currentTime / playback.duration) * 100
    : 0;

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || playback.duration === 0) return;

    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * playback.duration;

    seekTo(Math.max(0, Math.min(newTime, playback.duration)));
  };

  return (
    <div className="progress-container">
      <span className="time-display">{formatTime(playback.currentTime)}</span>
      <div
        className="progress-bar"
        ref={progressRef}
        onClick={handleClick}
      >
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
          <div
            className="progress-handle"
            style={{ left: `${progress}%` }}
          />
        </div>
      </div>
      <span className="time-display">{formatTime(playback.duration)}</span>
    </div>
  );
}
