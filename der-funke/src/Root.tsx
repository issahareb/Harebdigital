import {Composition} from 'remotion';
import {Smoke} from './Smoke';
import {DURATION_FRAMES, FPS, HEIGHT, WIDTH} from './timing';

export const RemotionRoot = () => (
  <>
    <Composition id="Smoke" component={Smoke} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
