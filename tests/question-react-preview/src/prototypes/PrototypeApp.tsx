import { useCallback, useState } from 'react';
import { ProtoPicker, type ProtoVariantMeta } from './ProtoPicker';
import { MoraCrispVariant } from './MoraCrispVariant';
import { AppleFluidVariant } from './AppleFluidVariant';
import { EditorialStudioVariant } from './EditorialStudioVariant';
import type { ProtoScreen } from './syntheticData';

const VARIANTS: readonly ProtoVariantMeta[] = [
  { id: 'mora-crisp', label: 'Mora Brilliant' },
  { id: 'apple-fluid', label: 'Apple Fluid' },
  { id: 'editorial-studio', label: 'Editorial Studio' }
];

function readInitialVariant(): number {
  const raw = new URLSearchParams(window.location.search).get('v');
  const parsed = Number.parseInt(raw || '', 10);
  if (parsed >= 1 && parsed <= VARIANTS.length) return parsed - 1;
  return 0;
}

function readInitialScreen(): ProtoScreen {
  const raw = new URLSearchParams(window.location.search).get('s');
  if (raw === 'home' || raw === 'path' || raw === 'quiz' || raw === 'you') return raw;
  return 'home';
}

export function PrototypeApp() {
  const [variantIndex, setVariantIndex] = useState<number>(readInitialVariant);
  const [screen, setScreen] = useState<ProtoScreen>(readInitialScreen);
  const [replayNonce, setReplayNonce] = useState(0);

  const selectVariant = useCallback((nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= VARIANTS.length) return;
    setVariantIndex(nextIndex);
    setReplayNonce(n => n + 1);
    const url = new URL(window.location.href);
    url.searchParams.set('v', String(nextIndex + 1));
    window.history.replaceState(null, '', url);
  }, []);

  const selectScreen = useCallback((nextScreen: ProtoScreen) => {
    setScreen(nextScreen);
    const url = new URL(window.location.href);
    url.searchParams.set('s', nextScreen);
    window.history.replaceState(null, '', url);
  }, []);

  const replay = useCallback(() => {
    setReplayNonce(n => n + 1);
  }, []);

  const key = `${VARIANTS[variantIndex].id}-${replayNonce}`;

  return (
    <>
      <div id="proto-stage">
        {variantIndex === 0 && <MoraCrispVariant key={key} screen={screen} onScreenChange={selectScreen} />}
        {variantIndex === 1 && <AppleFluidVariant key={key} screen={screen} onScreenChange={selectScreen} />}
        {variantIndex === 2 && <EditorialStudioVariant key={key} screen={screen} onScreenChange={selectScreen} />}
      </div>
      <ProtoPicker
        variants={VARIANTS}
        activeIndex={variantIndex}
        onSelect={selectVariant}
        onReplay={replay}
      />
    </>
  );
}
