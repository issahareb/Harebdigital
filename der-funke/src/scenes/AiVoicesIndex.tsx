import React from 'react';
import {ChatGPTLayer, ClaudeLayer, GeminiInside, OrbLayer} from './AiVoices';

export const AiVoices: React.FC = () => (
  <>
    <ChatGPTLayer part="back" />
    <OrbLayer />
    <GeminiInside />
    <ClaudeLayer />
    <ChatGPTLayer part="front" />
  </>
);
