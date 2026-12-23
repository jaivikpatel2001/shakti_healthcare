"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const STOPPED = "welcome-stopped";

/** Never with data saver, and never again for someone who has stopped it. */
function due() {
  try {
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    return !saver && !localStorage.getItem(STOPPED);
  } catch {
    return false; // Storage can be blocked. Then it plays only from the button.
  }
}

/**
 * The spoken welcome, once each time the site is opened or refreshed. Browsers refuse sound until the visitor
 * clicks or taps, so it tries at once and, when refused, again on each click until it plays.
 * The button plays it again, or stops it.
 */
export function WelcomeVoice() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!due()) return;
    const voice = audio.current!;
    voice.preload = "auto";
    const done = () => removeEventListener("click", greet);
    function greet(event?: MouseEvent) {
      const on = event?.target instanceof Element ? event.target : null;
      if (on?.closest("[data-voice]")) return done();
      // Links to the phone, email or another website: the visitor is leaving.
      if (on?.closest('a:not([href^="/"], [href^="#"])')) return;
      voice.play().then(done, () => {});
    }
    addEventListener("click", greet);
    if (document.visibilityState === "visible") greet();
    return done;
  }, []);

  const toggle = () => {
    const voice = audio.current!;
    if (playing) {
      voice.pause();
      voice.currentTime = 0;
    } else voice.play().catch(() => {});
    try {
      if (playing) localStorage.setItem(STOPPED, "yes");
      else localStorage.removeItem(STOPPED);
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
  };

  return (
    <>
      <button
        type="button"
        data-voice
        onClick={toggle}
        className="grid size-11 place-items-center rounded hover:bg-mist"
        aria-label={playing ? "Stop the welcome message" : "Play the welcome message"}
      >
        {playing ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
      </button>
      <audio
        ref={audio}
        src="/audio/welcome.mp3"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </>
  );
}
