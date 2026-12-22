/** team: four people with portraits, role and one line (demo: vets and head nurse) */
export default function Team() {
  return (
    <section id="team" data-8b-section="team">
      <div className="wrap">
        <div className="section-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Who it is for.</h2>
          <p className="m-text">Four people in one emergency, each seeing only what they need.</p>
        </div>
        <ul className="tm-grid" data-8b-items=":scope > li">
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="circle">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Emergency_Medical_Response_Training_%288499674%29.jpg/960px-Emergency_Medical_Response_Training_%288499674%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="640" alt="A driver at the wheel of a response vehicle" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape" aria-hidden="true" />Ambulance crew</h3>
            <p className="m-text-4">Destination and route</p>
            <p className="m-text">Gets a recommendation in seconds. It never blocks or overrules the choice.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="arch">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/EMS_Coordination_Branch_at_the_Unified_Coordination_Center_of_the_Massachusetts_Emergency_Management_Agency_overseeing_ambulance_dispatch_during_the_2022_Boston_Marathon_FQpiNhoXwBIns6R.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="720" alt="An emergency operations room" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-4" aria-hidden="true" />Dispatcher</h3>
            <p className="m-text-4">108 and private operators</p>
            <p className="m-text">Assigns a suitable hospital at the time of the call and watches it happen on one map.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="square">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/US_Navy_041015-N-6274T-001_The_Intensive_Care_Unit_%28ICU%29_aboard_the_amphibious_assault_ship_USS_Essex_%28LHD_2%29_is_serving_a_secondary_mission_as_a_hospital_ship.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="640" alt="A hospital ward with rows of beds" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-2" aria-hidden="true" />Receiving hospital</h3>
            <p className="m-text-4">BMC and private</p>
            <p className="m-text">Sees who is coming and when, and keeps its readiness current with one tap.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="diamond">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Patient_lying_in_hospital_bed_in_intensive_care_unit_in_Germany_in_2015.jpg/960px-Patient_lying_in_hospital_bed_in_intensive_care_unit_in_Germany_in_2015.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="1180" alt="A relative beside a patient in intensive care" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-3" aria-hidden="true" />Family</h3>
            <p className="m-text-4">Read-only tracking</p>
            <p className="m-text">Knows where the patient is going and when they will arrive.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
