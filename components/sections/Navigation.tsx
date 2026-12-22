'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#doors', label: 'Two sides' },
  { href: '#care', label: 'Features' },
  { href: '#team', label: 'Who' },
  { href: '#prices', label: 'Scoring' },
  { href: '#contact', label: 'Try it' }
];

/** navigation: top bar: arch logo and wordmark, section links, Book a visit button; phone menu overlay */
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<'true' | 'false' | undefined>(undefined);
  const nav = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  openRef.current = open;

  // The phone menu covers the page: stop the smooth wheel scrolling under it. Focus moves in on open (not on first render).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);

    // Hide the bar while scrolling down, show it again on scrolling up.
    let last = window.scrollY, travel = 0, frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 120 || travel < -24) setHidden('false');
      else if (travel > 24 && !openRef.current && !nav.current?.contains(document.activeElement)) setHidden('true');
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });

    const element = nav.current;
    const height = () => { if (element) document.documentElement.style.setProperty('--navigation-height', `${element.offsetHeight}px`); };
    height();
    const observer = new ResizeObserver(height);
    if (element) observer.observe(element);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden} ref={nav} onFocus={() => setHidden('false')}>
      <a className="nav__logo" href="#opening" aria-label="SwarnaPath, back to the top">
        {" "}
        <span className="nav__mark" aria-hidden="true" />
        {" "}
        <span className="nav__word" aria-hidden="true">swarna<span>path</span></span>
        {" "}
      </a>
      {" "}
      <nav className="nav__menu" aria-label="Main">
        <a className="m-link-2" href="#doors">Two sides</a>
        {" "}
        <a className="m-link-2" href="#care">Features</a>
        {" "}
        <a className="m-link-2" href="#team">Who</a>
        {" "}
        <a className="m-link-2" href="#prices">Scoring</a>
        {" "}
        <a className="m-link-2" href="#contact">Try it</a>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="/command">
        <span className="m-btn__label">Live demo</span>
      </a>
      {" "}
      <button className="nav__toggle" type="button" aria-expanded={open} aria-controls="nav-sheet" ref={openButton} onClick={() => setOpen(true)}>
        <span className="nav__bars" aria-hidden="true">
          <i />
          <i />
        </span>
        <span>Menu</span>
      </button>
      {" "}
      <div className="nav__sheet" id="nav-sheet" hidden={!open}>
        <nav className="nav__sheet-links" aria-label="Main, mobile">
          {LINKS.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 ? " " : null}
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn-3" href="/command" onClick={() => setOpen(false)}>
          <span className="m-btn__label">Live demo</span>
        </a>
        {" "}
        <button className="nav__toggle nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
          <span className="nav__bars" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>Close</span>
        </button>
      </div>
    </header>
  );
}
