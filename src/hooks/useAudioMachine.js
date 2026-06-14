import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function useAudioMachine() {
  const trackRef = useRef(null);
  const ambienceRef = useRef(null);
  const lyricTimerRef = useRef(null);
  const bubbleIdRef = useRef(1);

  const [nowPlaying, setNowPlaying] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lyricBubbles, setLyricBubbles] = useState([]);

  const clearLyrics = useCallback(() => {
    window.clearInterval(lyricTimerRef.current);
    lyricTimerRef.current = null;
    setLyricBubbles([]);
  }, []);

  const startLyrics = useCallback((record) => {
    clearLyrics();
    if (!record?.lyrics?.length) return;

    let i = 0;
    const drop = () => {
      const id = bubbleIdRef.current++;
      const line = record.lyrics[i % record.lyrics.length];
      const left = 16 + Math.random() * 58;
      const drift = -12 + Math.random() * 24;
      const delay = Math.random() * 0.2;
      i += 1;

      setLyricBubbles((items) => [...items.slice(-5), { id, line, left, drift, delay }]);
      window.setTimeout(() => {
        setLyricBubbles((items) => items.filter((item) => item.id !== id));
      }, 7800);
    };

    drop();
    lyricTimerRef.current = window.setInterval(drop, 3100);
  }, [clearLyrics]);

  const primeAudio = useCallback(async () => {
    const nodes = [trackRef.current, ambienceRef.current].filter(Boolean);
    await Promise.allSettled(
      nodes.map(async (node) => {
        const wasMuted = node.muted;
        node.muted = true;
        try {
          await node.play();
          node.pause();
          node.currentTime = 0;
        } catch {
          // Browser may still deny; the explicit click on a record will play later.
        } finally {
          node.muted = wasMuted;
        }
      })
    );
  }, []);

  const playRecord = useCallback(async (record) => {
    if (!trackRef.current || !record) return false;

    if (nowPlaying?.id === record.id) {
      if (playing) {
        trackRef.current.pause();
        setPlaying(false);
        clearLyrics();
        return false;
      }

      try {
        await trackRef.current.play();
        setPlaying(true);
        startLyrics(record);
        return true;
      } catch {
        return false;
      }
    }

    trackRef.current.pause();
    trackRef.current.src = record.file;
    trackRef.current.currentTime = 0;

    try {
      await trackRef.current.play();
      setNowPlaying(record);
      setPlaying(true);
      startLyrics(record);
      return true;
    } catch {
      setNowPlaying(record);
      setPlaying(false);
      return false;
    }
  }, [clearLyrics, nowPlaying, playing, startLyrics]);

  const togglePlay = useCallback(async () => {
    if (!trackRef.current || !nowPlaying) return false;

    if (playing) {
      trackRef.current.pause();
      setPlaying(false);
      clearLyrics();
      return false;
    }

    try {
      await trackRef.current.play();
      setPlaying(true);
      startLyrics(nowPlaying);
      return true;
    } catch {
      return false;
    }
  }, [clearLyrics, nowPlaying, playing, startLyrics]);

  const stop = useCallback(() => {
    trackRef.current?.pause();
    if (trackRef.current) trackRef.current.currentTime = 0;
    clearLyrics();
    setPlaying(false);
    setNowPlaying(null);
  }, [clearLyrics]);

  const onEnded = useCallback(() => {
    setPlaying(false);
    clearLyrics();
  }, [clearLyrics]);

  useEffect(() => {
    const ambience = ambienceRef.current;
    if (!ambience) return;

    ambience.loop = true;
    ambience.volume = playing ? 0.045 : 0.16;
  }, [playing]);

  useEffect(() => {
    const nodes = [trackRef.current, ambienceRef.current].filter(Boolean);
    for (const node of nodes) node.muted = muted;
  }, [muted]);

  const startAmbience = useCallback(() => {
    const ambience = ambienceRef.current;
    if (!ambience) return;
    ambience.volume = playing ? 0.045 : 0.16;
    ambience.loop = true;
    ambience.play().catch(() => {
      const retry = () => {
        ambience.play().catch(() => {});
        window.removeEventListener("pointerdown", retry);
      };
      window.addEventListener("pointerdown", retry, { once: true });
    });
  }, [playing]);

  useEffect(() => () => window.clearInterval(lyricTimerRef.current), []);

  return useMemo(() => ({
    trackRef,
    ambienceRef,
    nowPlaying,
    playing,
    muted,
    lyricBubbles,
    setMuted,
    primeAudio,
    playRecord,
    togglePlay,
    startAmbience,
    stop,
    onEnded
  }), [
    nowPlaying,
    playing,
    muted,
    lyricBubbles,
    primeAudio,
    playRecord,
    togglePlay,
    startAmbience,
    stop,
    onEnded
  ]);
}
