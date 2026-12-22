/** Demo launcher: a plain GET form that opens the command view with the chosen pickup and emergency. */
export default function ContactForm() {
  return (
    <form className="ct-form" action="/command" method="get">
      <label className="m-field ct-wide">
        <span className="m-field__label">Ambulance pickup</span>
        <select className="m-field__input" name="pickup">
          <option value="kurla">Kurla (LBS Marg)</option>
          <option value="andheri">Andheri (JVLR)</option>
          <option value="dadar">Dadar TT</option>
          <option value="sion-panvel">Sion-Panvel corridor</option>
          <option value="thane">Thane West</option>
        </select>
      </label>
      <label className="m-field ct-wide">
        <span className="m-field__label">Emergency</span>
        <select className="m-field__input" name="type">
          <option value="stroke">Stroke</option>
          <option value="cardiac">Cardiac arrest</option>
          <option value="trauma">Major trauma</option>
          <option value="obstetric">Obstetric emergency</option>
        </select>
      </label>
      <p className="m-text-4">Simulation only. No real ambulance or hospital is contacted.</p>
      <button className="m-btn-3" type="submit">
        <span className="m-btn__label">Run the match</span>
      </button>
    </form>
  );
}
