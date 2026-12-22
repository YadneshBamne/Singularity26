import type { CSSProperties } from 'react';

/** prices: dark band: price list (service, what is included, price) and a note on estimates */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices">
      <div className="wrap pr-grid">
        <div className="pr-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">A score you can read.</h2>
          <p className="m-text">Hospitals that cannot treat the condition are removed first. The rest are ranked like this.</p>
          <aside className="pr-note">
            <span className="m-shape-6" aria-hidden="true" />
            <p className="m-text">Proposed model: free for government 108 and BMC hospitals, subscription for private hospital networks and ambulance fleets.</p>
          </aside>
          {" "}
          <span className="m-shape-2 pr-accent pr-accent--a" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
          {" "}
          <span className="m-shape-4 pr-accent pr-accent--b" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
        </div>
        <dl className="pr-ledger m-surface" data-8b-items=":scope > div">
          <div className="pr-row">
            <dt className="m-text-3">Clinical match</dt>
            <dd className="m-text-4">Specialist, equipment and blood the case needs</dd>
            <dd className="pr-price">40%</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Live capacity</dt>
            <dd className="m-text-4">ICU beds, ER bays and ventilators right now</dd>
            <dd className="pr-price">30%</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Travel time</dt>
            <dd className="m-text-4">Traffic, time of day and flooding</dd>
            <dd className="pr-price">30%</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Fresh feed</dt>
            <dd className="m-text-4">Live API, under 5 minutes old</dd>
            <dd className="pr-price">×0.98</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Nurse update</dt>
            <dd className="m-text-4">1-tap, 15 to 60 minutes old</dd>
            <dd className="pr-price">×0.90</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Stale feed</dt>
            <dd className="m-text-4">Over 3 hours: decays, call to confirm</dd>
            <dd className="pr-price">≤×0.65</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
