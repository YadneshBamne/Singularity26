import GoldShader from '@/components/ui/GoldShader';
import LoopSection from '@/components/ui/LoopSection';

// Mostly the page cream, so the first screen reads as early light and the text stays clear.
const SUNRISE = ['#f7efe2', '#ffd86b', '#f7efe2', '#f7bd39', '#fbe3a6'];

/** opening: first screen: headline, two buttons, wide photo and floating shapes; second screen: four numbered steps of a visit on a gold arch (animation: scene:opening-door) */
export default function Opening() {
  return (
    <LoopSection id="opening" data-8b-section="opening">
      <div className="op-first">
        <div className="op-sunrise" aria-hidden="true"><GoldShader colors={SUNRISE} /></div>
        <div className="op-intro">
          <h1 className="m-text-2 op-title"><span className="op-title__line">Not the nearest.</span> <span className="op-title__line">The hospital that is ready.</span></h1>
          <p className="m-text op-lede">SwarnaPath sends a Mumbai ambulance to the hospital that can treat this patient right now, and warns that hospital before it arrives.</p>
          <div className="op-actions">
            <a className="m-btn" href="/command">
              <span className="m-btn__label">Open live demo</span>
            </a>
            {" "}
            <a className="m-btn-2" href="tel:108">
              <span className="m-btn__label">Emergency? Call 108</span>
            </a>
          </div>
        </div>
        <div className="op-shapes" aria-hidden="true">
          <span className="op-shape op-shape--arch">
            <i />
          </span>
          {" "}
          <span className="op-shape op-shape--circle">
            <i />
          </span>
          {" "}
          <span className="op-shape op-shape--plus">
            <i className="m-shape-6" />
          </span>
          {" "}
          <span className="op-shape op-shape--diamond">
            <i className="m-shape-5" />
          </span>
          {" "}
          <span className="op-shape op-shape--square">
            <i className="m-shape-3" />
          </span>
        </div>
        <figure className="op-photo">
          <div className="op-photo__in">
            <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Hospital-patient-doctor-emergency-gurney-stretcher-1457247-pxhere.jpg/960px-Hospital-patient-doctor-emergency-gurney-stretcher-1457247-pxhere.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="640" alt="Hospital staff rushing a patient on a stretcher down a corridor" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op-second">
        <div className="op-door" aria-hidden="true"><GoldShader /></div>
        <div className="op-visit">
          <h2 className="m-text-2 op-visit__title">The golden hour, in four steps.</h2>
          <ol className="op-steps" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 1</span>
                <span className="m-shape-2 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Speak the symptoms</h3>
              <p className="m-text">The crew taps the mic and talks in English, Hindi or Marathi. Speech becomes a short medical summary, hands stay on the patient.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 2</span>
                <span className="m-shape-6 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Match the hospital</h3>
              <p className="m-text">Hospitals are ranked on the right specialist, bed and equipment, then on traffic and flood adjusted travel time.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 3</span>
                <span className="m-shape-5 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Hold the bed</h3>
              <p className="m-text">Sending the ambulance holds a bed for 15 minutes, so two ambulances do not race for the last one.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 4</span>
                <span className="m-shape-3 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Arrive expected</h3>
              <p className="m-text">The emergency team gets condition, vitals and live ETA. The family gets the hospital name and arrival time.</p>
            </li>
          </ol>
        </div>
      </div>
    </LoopSection>
  );
}
