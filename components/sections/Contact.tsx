import ContactForm from '@/components/ui/ContactForm';
import GoldShader from '@/components/ui/GoldShader';

/** contact: gold arch panel: address, phone, email, hours, photo and a visit request form (animation: scene:contact-arch) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-panel">
        <div className="ct-glow" aria-hidden="true"><GoldShader /></div>
        <div className="ct-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">See it live.</h2>
          <p className="m-text">Pick where the ambulance is and what is wrong, then watch the match happen.</p>
        </div>
        <div className="ct-grid">
          <div className="ct-info">
            <div className="ct-photo" data-8b-motion="reshape" data-8b-enter="86%" data-from="arch">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/US_Navy_041015-N-6274T-001_The_Intensive_Care_Unit_%28ICU%29_aboard_the_amphibious_assault_ship_USS_Essex_%28LHD_2%29_is_serving_a_secondary_mission_as_a_hospital_ship.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="640" alt="A quiet hospital ward" loading="lazy" />
            </div>
            <dl className="ct-facts">
              <div className="ct-fact">
                <dt>Demo area</dt>
                <dd>Mumbai, Thane and Navi Mumbai</dd>
              </div>
              <div className="ct-fact">
                <dt>Hospitals</dt>
                <dd>10, with simulated live status</dd>
              </div>
              <div className="ct-fact">
                <dt>Emergency</dt>
                <dd><a className="m-link" href="tel:108">108</a></dd>
              </div>
              <div className="ct-fact">
                <dt>Data</dt>
                <dd>Roads and locations real, readiness simulated</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
