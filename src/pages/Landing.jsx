import { useEffect } from 'react';
import { useHostedScript } from '../useHostedScript.js';
import body from './landing.body.html?raw';
import script from './landing.script.js?raw';

export default function Landing() {
  useEffect(() => {
    const d = document.documentElement, b = document.body;
    const prev = { d: d.style.overflow, bo: b.style.overflow, bt: b.style.touchAction };
    d.style.overflow = 'hidden'; b.style.overflow = 'hidden'; b.style.touchAction = 'none';
    return () => { d.style.overflow = prev.d; b.style.overflow = prev.bo; b.style.touchAction = prev.bt; };
  }, []);
  useHostedScript(script);
  return <div className="w-full h-screen flex flex-col font-sans antialiased landing-bg-surface select-none relative overflow-hidden" dangerouslySetInnerHTML={{ __html: body }} />;
}
