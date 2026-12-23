'use client';
import { useEffect } from 'react';

// Loads the template's original vanilla JS (public/assets/js) after React has hydrated,
// in the same order as the HTML template: art.js, vespra.js, and vespra-gl.js on WebGL pages.
// Every link in the site is a normal <a>, so each navigation is a full page load and the
// scripts boot fresh on every page, exactly as in the static template.
export default function VespraScripts({ gl = false }) {
  useEffect(() => {
    if (window.__vespraScripts) return; // guard against React StrictMode double-run in dev
    window.__vespraScripts = true;
    const files = ['/assets/js/art.js', '/assets/js/vespra.js'];
    if (gl) files.push('/assets/js/vespra-gl.js');
    files.forEach((src) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false; // keep execution order
      document.body.appendChild(s);
    });
  }, [gl]);
  return null;
}
