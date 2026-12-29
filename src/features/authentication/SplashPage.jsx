export default function SplashPage({ onContinue }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-visual" aria-hidden="true">
        <div className="mascot-card">
          <img src={`${import.meta.env.BASE_URL}mascot.png`} alt="" />
          <span>Mascot icon</span>
        </div>
      </div>

      <section className="welcome-panel" aria-labelledby="welcome-heading">
        <div className="welcome-brand">
          <h1 id="welcome-heading">Super Education</h1>
          <p>Animation based learning</p>
        </div>
        <button className="google-button" type="button" onClick={onContinue}>
          <svg
            className="google-mark"
            viewBox="0 0 48 48"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="#4285F4"
              d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
            />
            <path
              fill="#34A853"
              d="M6.3 14.7l6.6 4.8C14.7 15.3 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.4 4.3-17.7 10.7z"
            />
            <path
              fill="#FBBC05"
              d="M24 44c5.2 0 10-2 13.6-5.3l-6.3-5.3c-1.7 1.3-4 2.1-7.3 2.1-5 0-9.3-3.3-11-7.8l-6.6 5C9.7 39.7 16.4 44 24 44z"
            />
            <path
              fill="#EA4335"
              d="M12.9 27.7c-.4-1.2-.7-2.4-.7-3.7s.2-2.5.7-3.7l-6.6-4.8C4.8 18 4 20.9 4 24s.8 6 2.3 8.5l6.6-4.8z"
            />
          </svg>
          <span>Sign in with Google</span>
        </button>
        <p className="welcome-tagline">Learn · Explore · Excel</p>
      </section>
    </main>
  );
}
