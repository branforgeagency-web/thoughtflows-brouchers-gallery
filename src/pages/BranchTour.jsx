import { useHostedScript } from '../useHostedScript.js';
import body from './branchtour.body.html?raw';
import script from './branchtour.script.js?raw';

export default function BranchTour() {
  useHostedScript(script);
  return <div className="w-full min-h-screen flex flex-col font-sans antialiased landing-bg-surface text-slate-800" dangerouslySetInnerHTML={{ __html: body }} />;
}
