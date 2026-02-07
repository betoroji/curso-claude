import { PlayerProvider } from './context/PlayerContext';
import { Turntable } from './components/Turntable/Turntable';
import { PlaybackControls } from './components/Controls/PlaybackControls';
import { ProgressBar } from './components/Controls/ProgressBar';
import { VolumeControl } from './components/Controls/VolumeControl';
import { Playlist } from './components/Playlist/Playlist';
import './App.css';

function App() {
  return (
    <PlayerProvider>
      <div className="app">
        <header className="app-header">
          <h1>Vinyl Player</h1>
        </header>

        <main className="app-main">
          <div className="player-section">
            <Turntable />

            <div className="controls-section">
              <ProgressBar />
              <PlaybackControls />
              <VolumeControl />
            </div>
          </div>

          <aside className="playlist-section">
            <Playlist />
          </aside>
        </main>
      </div>
    </PlayerProvider>
  );
}

export default App;
