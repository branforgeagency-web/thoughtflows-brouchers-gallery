import { useEffect } from 'react';

// Runs a page's original (vanilla) <script> body in global scope AFTER its markup
// has mounted, so inline onclick handlers and DOM-by-id logic work unchanged.
// Captures window/document listeners added at load time and removes them on unmount,
// then fires DOMContentLoaded so the page's own init runs.
export function useHostedScript(code) {
  useEffect(() => {
    const tracked = [];
    const wrap = (target) => {
      const orig = target.addEventListener;
      target.addEventListener = function (t, f, o) { tracked.push([target, t, f, o]); return orig.call(target, t, f, o); };
      return () => { target.addEventListener = orig; };
    };
    const unwrapW = wrap(window);
    const unwrapD = wrap(document);

    const s = document.createElement('script');
    s.textContent = code;
    document.body.appendChild(s);

    unwrapW(); unwrapD();
    // The pages start via DOMContentLoaded, which already fired — re-fire it so init runs.
    window.dispatchEvent(new Event('DOMContentLoaded'));

    return () => {
      tracked.forEach(([tg, t, f, o]) => { try { tg.removeEventListener(t, f, o); } catch (e) {} });
      s.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [code]);
}
