import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DoorScene, ExteriorScene } from "./components/ExteriorScene.jsx";
import { InteriorScene } from "./components/InteriorScene.jsx";
import { MOODS, RECORDS } from "./data/records.js";
import IDEAS from "./data/ideas_tagged.json";
import { useAudioMachine } from "./hooks/useAudioMachine.js";

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

function scoreIdea(idea, query) {
  const q = query.trim().toLowerCase();
  if (!q) return Math.random() * 0.01;

  const words = q.split(/\s+/).filter(Boolean);
  const moodHits = MOODS.filter((mood) => q.includes(mood));
  let score = 0;

  for (const mood of moodHits) {
    if (idea.m?.includes(mood)) score += 3.2;
  }

  const text = idea.t.toLowerCase();
  for (const word of words) {
    if (word.length < 2) continue;
    if (text.includes(word)) score += word.length > 4 ? 2.2 : 1.1;
  }

  return score + Math.random() * 0.35;
}

function pickSearchResult(query) {
  if (!IDEAS.length) return null;
  if (!query.trim()) return IDEAS[Math.floor(Math.random() * IDEAS.length)];

  const ranked = IDEAS
    .map((idea) => ({ idea, score: scoreIdea(idea, query) }))
    .filter((entry) => entry.score > 0.45)
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.idea || IDEAS[Math.floor(Math.random() * IDEAS.length)];
}

export default function App() {
  const audio = useAudioMachine();
  const timersRef = useRef([]);

  const [phase, setPhase] = useState("exterior");
  const [reidMode, setReidMode] = useState("idle");
  const [catState, setCatState] = useState("trot");
  const [purr, setPurr] = useState(false);
  const [handed, setHanded] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [tooltip, setTooltip] = useState(null);
  const [welcome, setWelcome] = useState(true);

  const schedule = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const enter = useCallback(async () => {
    await audio.primeAudio();
    setPhase("door");
    schedule(() => {
      setPhase("inside");
      audio.startAmbience();
      schedule(() => setWelcome(false), 8500);
    }, 1550);
  }, [audio, schedule]);

  const playRecord = useCallback(async (record) => {
    if (audio.nowPlaying?.id === record.id) {
      const resumed = await audio.togglePlay();
      setReidMode(resumed ? "groove" : "idle");
      setCatState(resumed ? "sleep" : "trot");
      return;
    }

    clearScheduled();
    setTooltip(null);
    setHanded(null);
    setSearchOpen(false);
    setReidMode("walk-shelf");
    setCatState("curious");
    await wait(520);

    setReidMode("reach");
    await wait(760);

    setReidMode("walk-machine");
    await wait(540);

    setReidMode("place");
    await wait(820);

    const success = await audio.playRecord(record);
    setReidMode(success ? "groove" : "idle");
    setCatState(success ? "sleep" : "trot");
  }, [audio, clearScheduled]);

  const pickRandom = useCallback(async () => {
    setTooltip(null);
    setSearchOpen(false);
    setReidMode("reach");
    await wait(650);
    const idea = IDEAS[Math.floor(Math.random() * IDEAS.length)];
    setHanded(idea);
    setReidMode("handing");
  }, []);

  const runSearch = useCallback(async () => {
    setTooltip(null);
    const result = pickSearchResult(searchVal);
    setSearchOpen(false);
    setReidMode("reach");
    await wait(620);
    setHanded(result);
    setReidMode("handing");
  }, [searchVal]);

  const dismissHanded = useCallback(() => {
    setHanded(null);
    setReidMode(audio.playing ? "groove" : "idle");
  }, [audio.playing]);

  const petCat = useCallback(() => {
    if (audio.playing) return;
    setCatState("sit");
    setPurr(true);
    schedule(() => setPurr(false), 2100);
    schedule(() => setCatState("trot"), 4300);
  }, [audio.playing, schedule]);

  useEffect(() => {
    if (audio.playing) setCatState("sleep");
    if (!audio.playing && catState === "sleep") setCatState("trot");
  }, [audio.playing]); // intentionally not depending on catState to avoid snapping pet animations

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setSearchOpen(false);
      setHanded(null);
      setWelcome(false);
      setTooltip(null);
      setReidMode(audio.playing ? "groove" : "idle");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [audio.playing]);

  useEffect(() => () => clearScheduled(), [clearScheduled]);

  const sharedInteriorProps = useMemo(() => ({
    nowPlaying: audio.nowPlaying,
    playing: audio.playing,
    reidMode,
    catState,
    purr,
    lyricBubbles: audio.lyricBubbles,
    handed,
    searchOpen,
    searchVal,
    tooltip,
    muted: audio.muted,
    totalIdeas: IDEAS.length,
    welcome,
    onDismissWelcome: () => setWelcome(false),
    onPlayRecord: playRecord,
    onToggle: async () => {
      const resumed = await audio.togglePlay();
      setReidMode(resumed ? "groove" : "idle");
      setCatState(resumed ? "sleep" : "trot");
    },
    onPetCat: petCat,
    onPickRandom: pickRandom,
    onOpenSearch: () => {
      setHanded(null);
      setSearchOpen(true);
    },
    onChangeSearch: setSearchVal,
    onRunSearch: runSearch,
    onDismissHanded: dismissHanded,
    onDismissSearch: () => setSearchOpen(false),
    onHover: setTooltip,
    onLeave: () => setTooltip(null),
    onToggleMute: () => audio.setMuted((m) => !m)
  }), [
    audio,
    reidMode,
    catState,
    purr,
    handed,
    searchOpen,
    searchVal,
    tooltip,
    welcome,
    playRecord,
    petCat,
    pickRandom,
    runSearch,
    dismissHanded
  ]);

  return (
    <>
      {phase === "exterior" && <ExteriorScene onEnter={enter} />}
      {phase === "door" && <DoorScene />}
      {phase === "inside" && <InteriorScene {...sharedInteriorProps} />}

      <audio ref={audio.trackRef} onEnded={audio.onEnded} preload="metadata" />
      <audio ref={audio.ambienceRef} src="/records/ambience.mp3" preload="auto" />
    </>
  );
}
