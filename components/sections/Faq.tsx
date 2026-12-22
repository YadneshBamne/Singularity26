/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap fq-grid">
        <div className="fq-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Before you ask.</h2>
          <p className="m-text">In a real emergency call <a className="m-link" href="tel:108">108</a>. This is a hackathon prototype.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Does it decide for the crew?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"No. It only recommends. It never delays the ambulance or overrules medical staff."}</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What data leaves the ambulance?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"A case number, type of emergency, age group, vital signs and arrival time. No name, phone number or Aadhaar. It is set to be purged after 24 hours."}</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What if a hospital has no live feed?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"Its confidence drops as the data ages, it is marked unverified, and the crew is asked to call before relying on it."}</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What if it fills up on the way?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"The hold is released, the next best hospital is locked and alerted, and the route changes."}</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What if the network drops?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"The cached route stays on screen and a short text message tells the hospital."}</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Is the data real?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">{"Hospital names and locations, roads and live traffic (from Mapbox) are real. Beds, specialists, hospital status and flood areas are simulated."}</p>
          </details>
        </div>
      </div>
    </section>
  );
}
