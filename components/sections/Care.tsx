import type { CSSProperties } from 'react';

/** services: list of six services, each row with a photo, text and a short note (animation: scene:care-index) */
export default function Care() {
  return (
    <section id="care" data-8b-section="services">
      <div className="wrap">
        <div className="section-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">What it does.</h2>
          <p className="m-text">Six features, each built for something that goes wrong on a real Mumbai evening.</p>
        </div>
        <ol className="ca-list" data-8b-items=":scope > li">
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "99", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "164", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "188", '--care-span-ca-rule-backgroundcolor-at75_6098': "99", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "164", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "188" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Paramedic_dispatch.jpg/960px-Paramedic_dispatch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="759" alt="A dispatcher working at a control desk" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Readiness matching</h3>
              <p className="m-text">Clinical match, live capacity and travel time, weighted by how fresh the hospital data is. Every score is shown.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-2" aria-hidden="true" />Top 3 with reasons</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "220", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "177", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "85", '--care-span-ca-rule-backgroundcolor-at75_6098': "220", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "177", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "85" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/%22AMBULANCE_HEARSE%22_%21_Mumbai_-_India%2C_April_13_2014._%2814096381996%29.jpg/960px-%22AMBULANCE_HEARSE%22_%21_Mumbai_-_India%2C_April_13_2014._%2814096381996%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="722" alt="Ambulances parked on an Indian street" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Flood-aware routing</h3>
              <p className="m-text">Peak hour traffic and waterlogging at Hindmata, Kurla, Sion and Milan Subway change the route and the ranking.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape" aria-hidden="true" />Monsoon mode</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "150", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "80", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "63", '--care-span-ca-rule-backgroundcolor-at75_6098': "150", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "80", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "63" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/ER_room_doctors_share_skills_with_New_York_Army_National_Guard_medics_140805-A-LS130-016.jpg/960px-ER_room_doctors_share_skills_with_New_York_Army_National_Guard_medics_140805-A-LS130-016.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="706" alt="Paramedics practising care on a patient" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Just say it</h3>
              <p className="m-text">Spoken symptoms and vitals become emergency type, age bracket and priority.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-4" aria-hidden="true" />English, Hindi, Marathi</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "61", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "172", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "145", '--care-span-ca-rule-backgroundcolor-at75_6098': "61", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "172", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "145" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/An_intensive_care_unit_in_a_hospital._Wellcome_L0075034.jpg/960px-An_intensive_care_unit_in_a_hospital._Wellcome_L0075034.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="956" alt="An empty intensive care bed" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Bed held for you</h3>
              <p className="m-text">The chosen bed is held while the ambulance travels and released if it diverts.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-3" aria-hidden="true" />15 minute hold</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "242", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "107", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "69", '--care-span-ca-rule-backgroundcolor-at75_6098': "242", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "107", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "69" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Muslim_Ambulance_Society_2010.jpg/960px-Muslim_Ambulance_Society_2010.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="720" alt="The side of a Mumbai ambulance with its phone numbers" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Mid-route diversion</h3>
              <p className="m-text">If the hospital fills up, the next best one is locked, alerted and routed to.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-6" aria-hidden="true" />No restart needed</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "226", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "168", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "211", '--care-span-ca-rule-backgroundcolor-at75_6098': "226", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "168", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "211" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/US_Navy_040125-N-6278K-002_USS_George_Washington_%28CVN_73%29_provides_emergency_medical_care_to_an_Italian_sailor_at_sea.jpg/960px-US_Navy_040125-N-6278K-002_USS_George_Washington_%28CVN_73%29_provides_emergency_medical_care_to_an_Italian_sailor_at_sea.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="686" alt="A medical team carrying a patient on a stretcher" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Offline fallback</h3>
              <p className="m-text">In a tunnel the cached route keeps guiding and the hospital gets one short text message.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-5" aria-hidden="true" />Under 160 characters</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
