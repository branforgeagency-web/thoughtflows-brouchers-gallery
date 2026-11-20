import { useHostedScript } from '../useHostedScript.js';
import body from './landing.body.html?raw';
import script from './landing.script.js?raw';

export default function Landing() {
  useHostedScript(script);
  return <div className="w-full h-screen flex flex-col font-sans antialiased landing-bg-surface select-none relative overflow-hidden" dangerouslySetInnerHTML={{ __html: body }} />;
}
