import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GAME_COPY,
  SAUCES,
  type FrySpec,
  type SauceId,
} from './data/copy';
import { isWebAudioAvailable, playCrunchSound } from './utils/crunchSound';
import { Snowfall } from './components/Snowfall';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Steps } from './components/Steps';
import { BucketGame, type AudioStatus } from './components/BucketGame';
import type { FloatingLabel } from './components/BucketScene';
import type { EatenRecord } from './components/SaucePicker';
import { Voucher } from './components/Voucher';
import { NoteAndShare } from './components/NoteAndShare';
import { FinePrint } from './components/FinePrint';
import { Footer } from './components/Footer';

export function App() {
  const [selectedSauceId, setSelectedSauceId] = useState<SauceId>('ketchup');
  const [eatenRecords, setEatenRecords] = useState<EatenRecord[]>([]);
  const [eatingIds, setEatingIds] = useState<number[]>([]);
  const [floatingLabels, setFloatingLabels] = useState<FloatingLabel[]>([]);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>(() =>
    isWebAudioAvailable() ? 'ready' : 'unsupported'
  );
  const [isMuted, setIsMuted] = useState<boolean>(() => !isWebAudioAvailable());

  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const activeTimers = timeoutsRef.current;
    return () => {
      activeTimers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const selectedSauce = useMemo(
    () => SAUCES.find((sauce) => sauce.id === selectedSauceId) ?? SAUCES[0],
    [selectedSauceId]
  );

  const eatenSet = useMemo(
    () => new Set(eatenRecords.map((record) => record.fryId)),
    [eatenRecords]
  );

  const eatingSet = useMemo(() => new Set(eatingIds), [eatingIds]);

  const handleEatFry = useCallback(
    (fry: FrySpec) => {
      if (eatenSet.has(fry.id) || eatingSet.has(fry.id)) return;

      // Play crunch sound via Web Audio API when not muted
      if (!isMuted && audioStatus === 'ready') {
        void playCrunchSound().then((result) => {
          if (result === 'unsupported') {
            setAudioStatus('unsupported');
            setIsMuted(true);
          } else if (result === 'blocked') {
            setAudioStatus('blocked');
            setIsMuted(true);
          }
        });
      }

      // Immediately start wiggle/squash animation
      setEatingIds((prev) => [...prev, fry.id]);

      // Floating "+1 fry" label at fry tip
      const labelKey = `${fry.id}-${Date.now()}`;
      setFloatingLabels((prev) => [
        ...prev,
        {
          key: labelKey,
          leftPercent: fry.leftPercent,
          bottomPx: fry.bottomPx + fry.heightPx - 6,
          text: GAME_COPY.floatLabel,
        },
      ]);

      // Record fry as eaten after crunch animation finishes
      const eatTimer = window.setTimeout(() => {
        setEatingIds((prev) => prev.filter((id) => id !== fry.id));
        setEatenRecords((prev) =>
          prev.some((record) => record.fryId === fry.id)
            ? prev
            : [...prev, { fryId: fry.id, sauce: selectedSauce, note: fry.note }]
        );
      }, 310);

      // Remove floating label after drift completes
      const labelTimer = window.setTimeout(() => {
        setFloatingLabels((prev) => prev.filter((item) => item.key !== labelKey));
      }, 920);

      timeoutsRef.current.push(eatTimer, labelTimer);
    },
    [audioStatus, eatenSet, eatingSet, isMuted, selectedSauce]
  );

  const handleToggleMute = useCallback(() => {
    if (audioStatus === 'unsupported') return;
    if (audioStatus === 'blocked') {
      // Retry unlocking audio on explicit user gesture
      void playCrunchSound().then((result) => {
        if (result === 'played') {
          setAudioStatus('ready');
          setIsMuted(false);
        } else if (result === 'unsupported') {
          setAudioStatus('unsupported');
          setIsMuted(true);
        }
      });
      return;
    }
    setIsMuted((prev) => !prev);
  }, [audioStatus]);

  const handleRefill = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    setEatingIds([]);
    setFloatingLabels([]);
    setEatenRecords([]);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Snowfall />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Steps />
        <BucketGame
          selectedSauce={selectedSauce}
          selectedSauceId={selectedSauceId}
          onSelectSauce={setSelectedSauceId}
          eatenRecords={eatenRecords}
          eatenSet={eatenSet}
          eatingSet={eatingSet}
          floatingLabels={floatingLabels}
          onEatFry={handleEatFry}
          onRefill={handleRefill}
          isMuted={isMuted}
          audioStatus={audioStatus}
          onToggleMute={handleToggleMute}
        />
        <Voucher eatenCount={eatenRecords.length} />
        <NoteAndShare />
        <FinePrint />
      </main>
      <Footer />
    </div>
  );
}

export default App;
