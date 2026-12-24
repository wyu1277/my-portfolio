"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import Image from "next/image";
import type { CreativeItem } from "@/data/creative";
import styles from "./VideoGrid.module.css";

function PlayIcon() {
  return (
    <svg className={styles.playIcon} width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      <circle cx="44" cy="44" r="42" fill="rgba(30,27,27,0.62)" stroke="#fff" strokeWidth="3" />
      <path d="M36 28 L64 44 L36 60 Z" fill="#fff" />
    </svg>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      {muted ? <path d="m22 9-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
    </svg>
  );
}

/** A grid of video posters. Choosing one opens it in a full-screen player, muted. */
export default function VideoGrid({ items }: { items: CreativeItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<CreativeItem | null>(null);
  const [muted, setMuted] = useState(true);

  // Open the dialog once a video has been chosen.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);

  function open(item: CreativeItem) {
    setMuted(true); // always start with the sound off
    setActive(item);
  }

  function close() {
    dialogRef.current?.close();
  }

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    if (muted && v.volume === 0) v.volume = 1;
  }

  // M is the usual mute key in video players.
  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key.toLowerCase() === "m" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      toggleSound();
    }
  }

  return (
    <>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.tile}
              onClick={() => open(item)}
              aria-label={`Play video: ${item.title}${item.meta ? `, ${item.meta}` : ""}`}
              aria-haspopup="dialog"
            >
              {item.poster ? (
                <Image
                  src={item.poster.src}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 90vw, 360px"
                  className={styles.poster}
                />
              ) : (
                <span className={styles.noPoster}>{item.title}</span>
              )}
              <PlayIcon />
            </button>
            <p className={styles.name}>{item.title}</p>
            <p className={styles.meta}>{item.meta}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={active ? `Video player: ${active.title}` : "Video player"}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onClose={() => {
          videoRef.current?.pause();
          setActive(null);
        }}
      >
        <button type="button" className={styles.close} onClick={close}>
          Close
        </button>

        {active && (
          <div className={styles.stage}>
            <video
              key={active.id}
              ref={videoRef}
              className={styles.player}
              style={{ aspectRatio: active.ratio, "--ratio": active.ratio } as CSSProperties}
              autoPlay
              muted
              playsInline
              controls
              preload="metadata"
              poster={active.poster?.src}
              aria-label={active.title}
              onVolumeChange={(e) => setMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
            >
              <source src={active.video} />
              {active.captions && (
                <track kind="captions" src={active.captions} srcLang="en" label="English" default />
              )}
            </video>
            <div className={styles.info}>
              <p className={styles.playerName}>{active.title}</p>
              {active.meta && <p className={styles.playerMeta}>{active.meta}</p>}
              <button type="button" className={styles.sound} onClick={toggleSound}>
                <SoundIcon muted={muted} /> {muted ? "Turn sound on" : "Turn sound off"}
              </button>
              {/* For people who can't see the video: what happens, and the words on screen. */}
              {active.alt && (
                <details className={styles.description}>
                  <summary>Video description</summary>
                  <p>{active.alt}</p>
                </details>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
