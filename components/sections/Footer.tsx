import type { CSSProperties } from 'react';

/** footer: rounded panel: brand line, address, three link columns, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-panel">
        <div className="ft-shapes" aria-hidden="true">
          <span className="m-shape" data-8b-motion="drift" data-drift="0.3" style={{ '--drift-translate-y-from': "21px", '--drift-translate-y-to': "-21px", '--drift-rotate-from': "-12deg", '--drift-rotate-to': "12deg" } as CSSProperties} />
          <span className="m-shape-2" data-8b-motion="drift" data-drift="-0.3" style={{ '--drift-translate-y-from': "-21px", '--drift-translate-y-to': "21px", '--drift-rotate-from': "12deg", '--drift-rotate-to': "-12deg" } as CSSProperties} />
          <span className="m-shape-3" data-8b-motion="drift" data-drift="0.3" style={{ '--drift-translate-y-from': "21px", '--drift-translate-y-to': "-21px", '--drift-rotate-from': "-12deg", '--drift-rotate-to': "12deg" } as CSSProperties} />
          <span className="m-shape-4" data-8b-motion="drift" data-drift="-0.3" style={{ '--drift-translate-y-from': "-21px", '--drift-translate-y-to': "21px", '--drift-rotate-from': "12deg", '--drift-rotate-to': "-12deg" } as CSSProperties} />
        </div>
        <div className="ft-brand">
          <p className="m-text-3">SwarnaPath, the ready hospital inside the golden hour.</p>
          <p className="m-text-4">Team Sticky Notes<br />A.P. Shah Institute of Technology, Thane</p>
        </div>
        <nav className="ft-col" aria-label="Demo">
          <p className="m-text-4">Demo</p>
          {" "}
          <a className="m-link-2" href="/command">Command view</a>
          {" "}
          <a className="m-link-2" href="/crew">Ambulance crew</a>
          {" "}
          <a className="m-link-2" href="/er">Hospital ER</a>
        </nav>
        <nav className="ft-col" aria-label="About">
          <p className="m-text-4">About</p>
          {" "}
          <a className="m-link-2" href="#care">Features</a>
          {" "}
          <a className="m-link-2" href="#prices">Scoring</a>
          {" "}
          <a className="m-link-2" href="#faq">Questions</a>
        </nav>
        <div className="ft-col">
          <p className="m-text-4">Emergency</p>
          {" "}
          <a className="m-link-2" href="tel:108">Call 108</a>
        </div>
        <div className="ft-base">
          <p className="m-text-4">© 2026 Team Sticky Notes · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <p className="m-text-4">Prototype with simulated data</p>
        </div>
      </div>
    </footer>
  );
}
