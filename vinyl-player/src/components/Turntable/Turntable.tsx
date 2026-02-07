import { VinylDisc } from './VinylDisc';
import { Tonearm } from './Tonearm';
import './Turntable.css';

export function Turntable() {
  return (
    <div className="turntable">
      <div className="turntable-surface">
        <div className="platter">
          <VinylDisc />
        </div>
        <Tonearm />
        <div className="turntable-logo">VINYL PLAYER</div>
      </div>
    </div>
  );
}
