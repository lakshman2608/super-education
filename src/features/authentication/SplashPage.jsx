export default function SplashPage({ onContinue }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-visual" aria-hidden="true">
        <div className="mascot-card">
          <img src={`${import.meta.env.BASE_URL}mascot.png`} alt="" />
        </div>
      </div>

      <section className="welcome-panel" aria-labelledby="welcome-heading">
        <div className="welcome-brand">
          <span className="welcome-brand-name">Super Education</span>
          <h1 id="welcome-heading">Curiosity grows here.</h1>
          <p>Free, animation-based lessons for every curious mind.</p>
        </div>
        <button className="welcome-cta" type="button" onClick={onContinue}>
          <span>Explore lessons for free</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className="welcome-tagline">Always free <span aria-hidden="true">·</span> Supported by clearly labeled ads</p>
      </section>
    </main>
  );
}
