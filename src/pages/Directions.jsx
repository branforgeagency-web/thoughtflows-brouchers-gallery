import { useHostedScript } from '../useHostedScript.js';
import body from './directions.body.html?raw';
import script from './directions.script.js?raw';

export default function Directions() {
  useHostedScript(script);
  return <div className="bg-brand-bgLight text-brand-slate font-sans antialiased selection:bg-brand-teal selection:text-white pb-24 md:pb-12 min-h-screen" dangerouslySetInnerHTML={{ __html: body }} />;
}
