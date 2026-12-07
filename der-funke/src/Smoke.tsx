import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {wordFrame} from './timing';

export const Smoke = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07080A', color: 'white', fontSize: 60, fontFamily: 'sans-serif'}}>
      <ThreeCanvas width={1080} height={1080}>
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 3, 3]} intensity={30} />
        <mesh rotation={[f / 30, f / 40, 0]}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial color="#3AA0FF" wireframe />
        </mesh>
      </ThreeCanvas>
      <div style={{position: 'absolute', top: 1300, left: 100}}>
        fühlen? @ {wordFrame('fühlen?')} · Erleben#2 @ {wordFrame('Erleben', 2)}
      </div>
    </AbsoluteFill>
  );
};
