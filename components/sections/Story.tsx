/** story: sticky building photo beside three dated paragraphs (demo: the clinic's history) (animation: scene:story-walk) */
export default function Story() {
  return (
    <section id="story" data-8b-section="story">
      <div className="wrap st-grid">
        <div className="st-stage">
          <figure className="st-frame">
            <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Mumbai-Schoolbus-Covid-Ambulance-BESTpedia.jpg/960px-Mumbai-Schoolbus-Covid-Ambulance-BESTpedia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail" width="960" height="763" alt="A Mumbai ambulance waiting at the kerb" loading="lazy" />
          </figure>
        </div>
        <div className="st-text">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Same patient, two evenings.</h2>
          <article className="st-step">
            <p className="m-badge">Today</p>
            <h3 className="m-text-3">Nearest hospital first</h3>
            <p className="m-text">The crew drives to the closest door through waterlogged roads. Nobody there knows they are coming.</p>
          </article>
          <article className="st-step">
            <p className="m-badge">Lost time</p>
            <h3 className="m-text-3">No neurologist, transfer again</h3>
            <p className="m-text">The patient is sent on through peak traffic. In this simulated case the golden hour is gone.</p>
          </article>
          <article className="st-step">
            <p className="m-badge">With SwarnaPath</p>
            <h3 className="m-text-3">Ready team at the door</h3>
            <p className="m-text">A slightly longer drive to a hospital that can treat stroke, with the scan and specialist waiting.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
