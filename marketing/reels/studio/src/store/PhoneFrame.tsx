// A generic phone drawn in CSS (no branded device art): black bezel, rounded screen, punch-hole camera, soft shadow.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { P, PHONE } from './slides';

export function PhoneFrame({ src, rawW, rawH, top, label, children }: { src: string | null; rawW: number; rawH: number; top: number; label: string; children?: React.ReactNode }) {
  const screenH = (PHONE.screenW * rawH) / rawW;
  const w = PHONE.screenW + 2 * PHONE.bezel;
  return (
    <div
      style={{
        position: 'absolute', top, left: '50%', marginLeft: -w / 2, width: w, height: screenH + 2 * PHONE.bezel,
        padding: PHONE.bezel, boxSizing: 'border-box', borderRadius: PHONE.radius, background: '#16181B',
        boxShadow: '0 40px 80px rgba(17,17,17,0.22), 0 8px 18px rgba(17,17,17,0.18), inset 0 0 0 3px #2C3035',
      }}
    >
      {/* side buttons */}
      <div style={{ position: 'absolute', right: -7, top: 260, width: 7, height: 120, borderRadius: 4, background: '#2C3035' }} />
      <div style={{ position: 'absolute', right: -7, top: 420, width: 7, height: 190, borderRadius: 4, background: '#2C3035' }} />
      <div style={{ position: 'relative', width: PHONE.screenW, height: screenH, borderRadius: PHONE.radius - PHONE.bezel, overflow: 'hidden', background: P.bg }}>
        {children ?? (src ? (
          <Img src={staticFile(src)} style={{ width: '100%', height: '100%', display: 'block' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 60, boxSizing: 'border-box', textAlign: 'center', fontSize: 40, color: P.inkMuted, border: `6px dashed ${P.mint}`, borderRadius: PHONE.radius - PHONE.bezel }}>
            {label}
          </div>
        ))}
        <div style={{ position: 'absolute', top: 16, left: '50%', marginLeft: -12, width: 24, height: 24, borderRadius: 12, background: '#0B0C0D' }} />
      </div>
    </div>
  );
}
