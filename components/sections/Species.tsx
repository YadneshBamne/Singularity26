import type { CSSProperties } from 'react';

/** species: four overlapping colour panels, one per group (demo: animals the clinic treats) (animation: scene:species-deal) */
export default function Species() {
  return (
    <section id="species" data-8b-section="species">
      <div className="wrap section-head">
        <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Stroke, heart, trauma, birth.</h2>
        <p className="m-text">Each emergency needs different things. A hospital missing any one of them is not offered as ready.</p>
      </div>
      <div className="sp-stage">
        <ul className="sp-row" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="sp-panel sp-panel--dogs" style={{ '--species-turn': "-9deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/US_Navy_060604-N-2832L-048_Diane_Speranza%2C_a_Project_Hope_volunteer_and_emergency_room_nurse_assigned_to_casualty_receiving%2C_prepares_a_boy_on_his_fifth_birthday_for_doctors.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="638" alt="A child being prepared for a CT scan by medical staff" loading="lazy" />
            </div>
            <h3 className="m-text-3">Stroke</h3>
            <p className="m-text">CT scan, neurologist and an ICU bed.</p>
          </li>
          <li className="sp-panel sp-panel--cats" style={{ '--species-turn': "6deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Herzkatheterlabor_modern.jpeg/960px-Herzkatheterlabor_modern.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="720" alt="A cardiac catheterisation laboratory" loading="lazy" />
            </div>
            <h3 className="m-text-3">Cardiac arrest</h3>
            <p className="m-text">Cath lab, cardiologist and an ICU bed.</p>
          </li>
          <li className="sp-panel sp-panel--small" style={{ '--species-turn': "-4deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Flickr_-_Official_U.S._Navy_Imagery_-_Service_members_from_the_U.S._Navy_and_Australian_army_help_lift_a_Filipino_women_onto_a_bed_in_the_intensive_care_unit..jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="598" alt="A trauma team moving a patient" loading="lazy" />
            </div>
            <h3 className="m-text-3">Major trauma</h3>
            <p className="m-text">Operating theatre, trauma team, blood bank and ventilator.</p>
          </li>
          <li className="sp-panel sp-panel--exotic" style={{ '--species-turn': "11deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/From_left%2C_U.S._Air_Force_Lt._Col._Richard_Degrosa%2C_an_emergency_room_doctor%3B_Lt._Col._Gerald_Fortuna%2C_a_trauma_surgeon%3B_and_Master_Sgt._Jose_Arias-Patino%2C_an_operating_room_surgical_technician%2C_all_with_140117-F-RW714-754.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="639" alt="Surgeons working in an operating theatre" loading="lazy" />
            </div>
            <h3 className="m-text-3">Obstetric emergency</h3>
            <p className="m-text">OB-GYN, operating theatre, and NICU or blood.</p>
          </li>
        </ul>
        {" "}
        <span className="m-shape-2 sp-accent sp-accent--a" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape-6 sp-accent sp-accent--b" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape-5 sp-accent sp-accent--c" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape sp-accent sp-accent--d" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
      </div>
    </section>
  );
}
