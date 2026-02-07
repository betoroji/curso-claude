import { usePlayer } from '../../context/PlayerContext';
import { FileUploader } from './FileUploader';
import { formatTime } from '../../utils/formatTime';
import './Playlist.css';

export function Playlist() {
  const { playlist, playback, playTrack, removeTrack } = usePlayer();

  return (
    <div className="playlist-container">
      <h2 className="playlist-title">Lista de reproduccion</h2>

      <FileUploader />

      {playlist.tracks.length > 0 ? (
        <div className="playlist-tracks">
          {playlist.tracks.map((track, index) => (
            <div
              key={track.id}
              className={`playlist-item ${
                playlist.currentIndex === index ? 'active' : ''
              } ${
                playback.isPlaying && playlist.currentIndex === index ? 'playing' : ''
              }`}
              onClick={() => playTrack(track.id)}
            >
              <div className="track-index">
                {playback.isPlaying && playlist.currentIndex === index ? (
                  <div className="playing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <div className="track-info">
                <span className="track-name">{track.name}</span>
                <span className="track-duration">
                  {track.duration > 0 ? formatTime(track.duration) : '--:--'}
                </span>
              </div>
              <button
                className="track-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  removeTrack(track.id);
                }}
                title="Eliminar"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="playlist-empty">
          <p>No hay canciones en la lista</p>
        </div>
      )}
    </div>
  );
}
