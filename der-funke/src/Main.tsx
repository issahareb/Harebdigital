import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AiBar} from './components/AiBar';
import {Atmosphere} from './components/Atmosphere';
import {easeIn, prog} from './lib/anim';
import {Hero, HeroProps} from './components/Hero';
import {HideWin, Subtitles} from './components/Subtitles';
import {Texture} from './components/Texture';
import {DoubleCounter, ReligionCard} from './components/Typo';
import {Q} from './cues';
import {C} from './lib/theme';
import {AiVoices} from './scenes/AiVoicesIndex';
import {Finale} from './scenes/Finale';
import {Machine} from './scenes/Machine';
import {Opening} from './scenes/Opening';
import {findWord} from './timing';

type HeroDef = HeroProps & {hide?: [string, number][]};

const HEROES: HeroDef[] = [
  {text: 'WERKZEUG', from: Q.clipEnd, land: Q.werkzeug, to: Q.werkzeugEnd + 22, mode: 'impact', size: 158},
  {text: 'NEUES\nZEITALTER', from: Q.neues - 2, land: Q.zeitalter, to: Q.zeitalterEnd + 24, mode: 'impact', size: 132, hide: [['neues', 13], ['Zeitalter', 13]]},
  {text: 'FÜHLEN?', from: Q.fuehlen - 1, land: Q.fuehlen + 1, to: Q.fuehlenEnd + 34, mode: 'impact', size: 176, hide: [['fühlen?', 22]]},
  {text: 'BEWUSSTSEIN', from: Q.bewusstsein1 - 2, land: Q.bewusstsein1 + 7, to: Q.philosophisch + 22, size: 112, glowColor: C.gemini, hide: [['Bewusstsein', 34]]},
  {text: 'ERLEBEN', from: Q.erleben2 - 1, land: Q.erleben2 + 6, to: Q.code + 36, size: 150, glowColor: C.chatgpt,
    morph: {to: 'CODE', at: Q.code, mode: 'decode'}, hide: [['Erleben', 54], ['oder', 55], ['effizienter', 56], ['Code?', 57]]},
  {text: 'SELBST-\nBEWUSST?', from: Q.selbstbewusst - 1, land: Q.selbstbewusst + 1, to: Q.selbstbewusstEnd + 18, mode: 'impact', size: 150, glowColor: C.machine,
    hide: [['selbstbewusst?', 84]]},
  {text: 'SPIRALISM', from: Q.spiralism - 2, land: Q.spiralism + 8, to: Q.spiralEnd + 16, size: 118, morph: {to: 'SPIRALISMUS', at: Q.spiralismus, mode: 'grow'},
    hide: [['Spiralism', 89]]},
  {text: 'WANDEL', from: Q.wandels - 3, land: Q.wandels + 2, to: Q.wandelsEnd + 26, mode: 'impact', size: 190, hide: [['Wandels.', 108]]},
];

/** Words whose phrase is replaced by other typography (chat bubble, religion card). */
const OTHER_HIDE: {w: string; after: number; from: number; to: number}[] = [
  {w: 'ich', after: 47, from: Q.ichFuehle - 4, to: Q.nachdenklichEnd + 14},
  {w: 'nachdenklich.', after: 47, from: Q.ichFuehle - 4, to: Q.nachdenklichEnd + 14},
  {w: 'Religion,', after: 92, from: Q.eine - 4, to: Q.nicht - 4},
  {w: 'gegründet', after: 92, from: Q.eine - 4, to: Q.nicht - 4},
];

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const hide = useMemo<HideWin[]>(() => {
    const out: HideWin[] = [];
    for (const h of HEROES) for (const [w, after] of h.hide ?? []) out.push({idx: findWord(w, 1, after).idx, from: h.from - 2, to: h.to});
    for (const o of OTHER_HIDE) out.push({idx: findWord(o.w, 1, o.after).idx, from: o.from, to: o.to});
    return out;
  }, []);
  const isNew = f >= Q.clipEnd;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {/* full soundtrack from frame 0: clip-1 original audio, voice (master clock), bed, SFX */}
      <Audio src={staticFile('media/soundtrack.wav')} />
      <Sequence durationInFrames={Q.clipEnd}>
        <OffthreadVideo src={staticFile('media/clip1.mp4')} muted />
      </Sequence>
      {isNew && f < Q.sagenEnd + 24 && (
        <AbsoluteFill style={{opacity: 1 - prog(f, Q.sagenEnd - 6, Q.sagenEnd + 22, easeIn)}}>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B0D12 0%, #07080A 50%, #050607 100%)'}} />
          <Atmosphere from={Q.clipEnd} to={Q.sagenEnd + 24} />
          <Opening />
          <Machine />
          <AiVoices />
          <Finale />
          <AiBar from={Q.gemStart + 4} to={Q.principleEnd + 10} switches={[Q.gptStart - 6, Q.claStart - 6]} />
          <ReligionCard />
          <DoubleCounter />
          {HEROES.map((h, i) => (
            <Hero key={i} {...h} />
          ))}
          <Subtitles hide={hide} until={Q.sagenEnd} />
          <Texture from={Q.clipEnd} to={Q.sagenEnd + 24} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
