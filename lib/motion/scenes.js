// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening-door
  motionKit.scene('opening-door', () => {
    const section = document.getElementById('opening');
    const arch = section.querySelector('.op-shape--arch');
    const door = section.querySelector('.op-door');
    const second = section.querySelector('.op-second');
    motionKit.measure(() => {
      const s = motionKit.box(section), a = motionKit.box(arch), d = motionKit.box(door), o = motionKit.box(second);
      motionKit.set(section, {
        '--opening-dx': `${d.x - a.x}px`, '--opening-dy': `${d.y - a.y}px`,
        '--opening-sx': d.w / a.w, '--opening-sy': d.h / a.h,
        '--opening-u': `${(o.y - s.y) / 1.1}px`
      });
    });
  });

  // scene-script:doors-open
  motionKit.scene('doors-open', () => {
    const grid = document.querySelector('#doors .dr-grid');
    const doors = [...grid.querySelectorAll('.dr-door')];
    motionKit.measure(() => {
      const g = motionKit.box(grid);
      doors.forEach((door, index) => {
        const d = motionKit.box(door);
        motionKit.set(door, { '--doors-shift': `${g.w / 2 - (d.x + d.w / 2)}px`, '--doors-side': index ? 1 : -1 });
      });
    });
  });

  // scene-script:species-deal
  motionKit.scene('species-deal', () => {
    const row = document.querySelector('#species .sp-row');
    const panels = [...row.querySelectorAll(':scope > li')];
    motionKit.measure(() => {
      const r = motionKit.box(row);
      panels.forEach(panel => {
        const p = motionKit.box(panel);
        motionKit.set(panel, { '--species-x': `${r.w / 2 - (p.x - r.x + p.w / 2)}px`, '--species-y': `${r.h / 2 - (p.y - r.y + p.h / 2) + 30}px` });
      });
    });
  });

  // scene-script:patients-track
  motionKit.scene('patients-track', () => {
    const section = document.getElementById('patients');
    const track = section.querySelector('.pt-track');
    const cards = [...track.querySelectorAll('.pt-card')];
    let distance = 0, top = 0, centres = [];
    const wave = () => {
      const shift = Math.min(distance, Math.max(0, scrollY - top));
      const width = innerWidth;
      cards.forEach((card, index) => {
        const raw = Math.min(1.4, Math.max(-1.4, (centres[index] - shift - width / 2) / width));
        const d = Math.sign(raw) * Math.max(0, Math.abs(raw) - 0.1);
        motionKit.set(card, { translate: `0px ${120 * d * d}px`, rotate: `${10 * d}deg` });
      });
    };
    motionKit.measure(() => {
      distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      motionKit.set(section, { '--patients-distance': `${distance}px` });
      top = motionKit.box(section).y;
      centres = cards.map(card => { const box = motionKit.box(card); return box.x + box.w / 2; });
      wave();
    });
    motionKit.track(section, 'top bottom', 'bottom top', wave);
  });

  // scene-script:contact-arch
  motionKit.scene('contact-arch', () => {
    const panel = document.querySelector('#contact .ct-panel');
    motionKit.measure(() => motionKit.set(panel, { '--contact-half': `${panel.offsetWidth / 2}px` }));
  });
}
