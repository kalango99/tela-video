"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Icon } from "./Icons";
import { fmtTime, type Video } from "@/lib/data";

export function Player({ video }: { video: Video }) {
  const total = video.seconds;
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [vol, setVol] = useState(1);
  const [muted, setMuted] = useState(false);
  const [idle, setIdle] = useState(false);
  const [buffered, setBuffered] = useState(0.18);
  const trackRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // reinicia ao trocar de vídeo
  useEffect(() => {
    setT(0);
    setPlaying(true);
    setBuffered(0.18);
  }, [video.id]);

  // relógio de reprodução
  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => {
      setT((prev) => {
        const next = prev + 0.25;
        if (next >= total) {
          setPlaying(false);
          return total;
        }
        return next;
      });
      setBuffered((b) => Math.min(1, b + 0.002));
    }, 250);
    return () => clearInterval(iv);
  }, [playing, total]);

  const bumpIdle = useCallback(() => {
    setIdle(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2600);
  }, []);

  const seekFromEvent = (e: MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    setT(Math.min(total, Math.max(0, x * total)));
  };

  const effectiveVol = muted ? 0 : vol;
  const pct = (t / total) * 100;

  return (
    <div
      className={`player ${idle ? "idle" : ""} ${playing ? "playing" : ""}`}
      style={{ "--poster-bg": video.bg } as CSSProperties}
      onMouseMove={bumpIdle}
      onMouseLeave={() => playing && setIdle(true)}
    >
      <div className="player-poster">
        <span className="poster-label">{video.poster}</span>
      </div>
      <div
        className="player-gradient"
        onClick={() => {
          setPlaying((p) => !p);
          bumpIdle();
        }}
      />

      <button
        className={`center-play ${playing ? "hidden" : ""}`}
        onClick={() => {
          setPlaying(true);
          bumpIdle();
        }}
        aria-label="Reproduzir"
      >
        <Icon name="play" size={34} />
      </button>

      <div className="controls" onClick={(e) => e.stopPropagation()}>
        <div className="scrub" ref={trackRef} onClick={seekFromEvent}>
          <div className="scrub-track">
            <div className="scrub-buffer" style={{ width: `${buffered * 100}%` }} />
            <div className="scrub-fill" style={{ width: `${pct}%` }} />
            <div className="scrub-knob" style={{ left: `${pct}%` }} />
          </div>
        </div>

        <div className="controls-row">
          <button
            className="ctrl-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pausar" : "Reproduzir"}
          >
            <Icon name={playing ? "pause" : "play"} size={26} />
          </button>
          <button className="ctrl-btn" aria-label="Próximo">
            <Icon name="next" size={24} />
          </button>

          <div className="volume">
            <button className="ctrl-btn" onClick={() => setMuted((m) => !m)} aria-label="Volume">
              <Icon name={effectiveVol === 0 ? "mute" : "volume"} size={24} />
            </button>
            <div className="volume-slider">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={effectiveVol}
                onChange={(e) => {
                  setVol(+e.target.value);
                  setMuted(+e.target.value === 0);
                }}
              />
            </div>
          </div>

          <span className="time">
            {fmtTime(t)} / {fmtTime(total)}
          </span>

          <span className="spacer" />

          <button className="ctrl-btn" aria-label="Legendas"><Icon name="captions" size={24} /></button>
          <button className="ctrl-btn" aria-label="Configurações"><Icon name="settings" size={24} /></button>
          <button className="ctrl-btn" aria-label="Miniplayer"><Icon name="miniplayer" size={22} /></button>
          <button className="ctrl-btn" aria-label="Modo cinema"><Icon name="theater" size={24} /></button>
          <button className="ctrl-btn" aria-label="Tela cheia"><Icon name="fullscreen" size={24} /></button>
        </div>
      </div>
    </div>
  );
}
