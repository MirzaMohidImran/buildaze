/* Shared Shopify-page line icons. Paths draw in when a parent gets .is-in. */
/* Small custom line icons, drawn on reveal. */
export function Ico({ name }) {
  const P = {
    bag: <><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
    split: <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M9 7v10M15 7v10" /></>,
    van: <><path d="M2 7h11v9H2zM13 10h4l3 3v3h-7" /><circle cx="6" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
    back: <><path d="M9 7 4 12l5 5" /><path d="M4 12h11a5 5 0 0 1 0 10h-2" /></>,
    aa: <><path d="M3 19 8 5l5 14M5 14h6" /><path d="M15 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM18 12v7" /></>,
    shield: <><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
    pen: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13 7 4 4" /></>,
    plus: <><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M12 8v8M8 12h8" /></>,
    up: <><path d="M4 18 10 12l4 4 6-8" /><path d="M15 8h5v5" /></>,
    funnel: <><path d="M3 5h18l-7 8v6l-4 2v-8z" /></>,
    swap: <><path d="M4 8h14l-3-3M20 16H6l3 3" /></>,
    refresh: <><path d="M20 12a8 8 0 1 1-3-6.2" /><path d="M20 4v5h-5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
    maple: <><path d="M12 3l1.5 3.5 2.5-1-1 4 3-1-1 3 3 1-4 3 .5 2-4-1v4h-1v-4l-4 1 .5-2-4-3 3-1-1-3 3 1-1-4 2.5 1z" /></>,
    box: <><path d="M3 7l9-4 9 4-9 4z" /><path d="M3 7v10l9 4 9-4V7M12 11v10" /></>,
    lang: <><path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 4-3 7-6 8" /><path d="m13 21 4-9 4 9M14.5 18h5" /></>,
    b2b: <><rect x="3" y="8" width="7" height="13" /><rect x="14" y="3" width="7" height="18" /><path d="M6 12h1M6 16h1M17 7h1M17 11h1M17 15h1" /></>,
    wrench: <><path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2z" /></>,
  };
  return <svg className="sp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>;
}

