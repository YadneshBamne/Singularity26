/** clinic-sides: two arch-cut photos either side of the copy (demo: separate cat and dog sides of the clinic) (animation: scene:doors-open) */
export default function Doors() {
  return (
    <section id="doors" data-8b-section="clinic-sides">
      <div className="wrap dr-grid">
        <figure className="dr-door dr-door--cat">
          <div className="dr-door__frame">
            <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Mumbai-Schoolbus-Covid-Ambulance-BESTpedia.jpg/960px-Mumbai-Schoolbus-Covid-Ambulance-BESTpedia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="763" alt="A yellow ambulance parked on a Mumbai road" loading="lazy" />
          </div>
          <figcaption className="m-badge">Crew side</figcaption>
        </figure>
        <div className="dr-copy">
          <span className="m-shape dr-mark" aria-hidden="true" />
          {" "}
          <h2 className="m-text-2">Two doors. One shared live picture.</h2>
          <p className="m-text">108, private operators, BMC and private hospitals do not share a view today. SwarnaPath gives the ambulance and the emergency room the same facts at the same moment.</p>
          <dl className="dr-sides">
            <div className="dr-side">
              <span className="m-shape-2" aria-hidden="true" />
              <dt className="m-text-3">Ambulance crew</dt>
              <dd className="m-text-4">Large buttons, top three hospitals with reasons. The crew always has the last word.</dd>
            </div>
            <div className="dr-side">
              <span className="m-shape-3" aria-hidden="true" />
              <dt className="m-text-3">Emergency room</dt>
              <dd className="m-text-4">One tap readiness updates, live ambulance alerts and a send-elsewhere button when full.</dd>
            </div>
            <div className="dr-side">
              <span className="m-shape-4" aria-hidden="true" />
              <dt className="m-text-3">Family</dt>
              <dd className="m-text-4">A read-only link with hospital, status and ETA. No clinical details.</dd>
            </div>
          </dl>
        </div>
        <figure className="dr-door dr-door--dog">
          <div className="dr-door__frame">
            <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/20250808_Intensive_care_unit_bed.jpg/960px-20250808_Intensive_care_unit_bed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="723" alt="An intensive care bed with monitors and infusion pumps" loading="lazy" />
          </div>
          <figcaption className="m-badge">Hospital side</figcaption>
        </figure>
      </div>
    </section>
  );
}
