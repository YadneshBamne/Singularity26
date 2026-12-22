/** patients: pinned horizontal row of seven cards (demo: patients of the month, name, breed, age, why they came) (animation: scene:patients-track) */
export default function Patients() {
  return (
    <section id="patients" data-8b-section="patients">
      <div className="pt-pin">
        <div className="wrap pt-head">
          <h2 className="m-text-2">One stroke, Kurla, 6:30 PM.</h2>
          <p className="m-text">A simulated scenario in seven moments. Photos are illustrative, not of real patients.</p>
        </div>
        <div className="pt-viewport">
          <ul className="pt-track" data-8b-items=":scope > li">
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Muslim_Ambulance_Society_2010.jpg/960px-Muslim_Ambulance_Society_2010.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="720" alt="A Mumbai ambulance with its helpline numbers" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Call</span>
                  <span className="m-text-4">00:00</span>
                </p>
                <p className="m-text">{"108 is called from LBS Marg in heavy rain."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/ER_room_doctors_share_skills_with_New_York_Army_National_Guard_medics_140805-A-LS130-016.jpg/960px-ER_room_doctors_share_skills_with_New_York_Army_National_Guard_medics_140805-A-LS130-016.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="706" alt="Paramedics assessing a patient" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Triage</span>
                  <span className="m-text-4">00:00</span>
                </p>
                <p className="m-text">{"\"Male, 60, slurred speech, right-side weakness.\" Read as a suspected stroke."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/EMS_Coordination_Branch_at_the_Unified_Coordination_Center_of_the_Massachusetts_Emergency_Management_Agency_overseeing_ambulance_dispatch_during_the_2022_Boston_Marathon_FQpiCsDWYAc_SuL.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="720" alt="A control room with screens" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Match</span>
                  <span className="m-text-4">00:01</span>
                </p>
                <p className="m-text">{"The nearest hospital is skipped: no neurologist on duty."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/20250808_Intensive_care_unit_bed.jpg/960px-20250808_Intensive_care_unit_bed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="723" alt="An intensive care bed ready for a patient" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Lock</span>
                  <span className="m-text-4">00:02</span>
                </p>
                <p className="m-text">{"A bed is held at the ready hospital for 15 minutes."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/%22AMBULANCE_HEARSE%22_%21_Mumbai_-_India%2C_April_13_2014._%2814096381996%29.jpg/960px-%22AMBULANCE_HEARSE%22_%21_Mumbai_-_India%2C_April_13_2014._%2814096381996%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="722" alt="Ambulances on an Indian street" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Route</span>
                  <span className="m-text-4">00:02</span>
                </p>
                <p className="m-text">{"The road avoids the waterlogged stretches."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/HmhCathLab.JPG/960px-HmhCathLab.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="638" alt="Staff preparing in a hospital procedure room" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Hospital told</span>
                  <span className="m-text-4">00:03</span>
                </p>
                <p className="m-text">{"The emergency room gets condition, vitals and ETA."}</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Flickr_-_Official_U.S._Navy_Imagery_-_Service_members_from_the_U.S._Navy_and_Australian_army_help_lift_a_Filipino_women_onto_a_bed_in_the_intensive_care_unit..jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="598" alt="A team moving a patient into care" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Arrive</span>
                  <span className="m-text-4">00:14</span>
                </p>
                <p className="m-text">{"The stroke team is already waiting."}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
