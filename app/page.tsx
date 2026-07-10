import Script from "next/script";

export default function Home() {
  return (
    <>
      <header className="app-header">
        <a className="brand" href="#/dashboard" aria-label="OPRA Practice Hub dashboard">
          <span className="brand-mark">O</span>
          <span>
            <strong>OPRA Practice Hub</strong>
            <small>600-question exam preparation</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#/dashboard">Dashboard</a>
          <a href="#/subjects">Subject practice</a>
          <a href="#/mistakes">Review mistakes</a>
        </nav>
      </header>

      <main id="app" tabIndex={-1}>
        <section className="empty-state">
          <h1>Preparing your exam bank</h1>
          <p>Building five complete OPRA-style practice sets.</p>
        </section>
      </main>

      <template id="loading-template">
        <section className="empty-state">
          <h1>Preparing your exam bank</h1>
          <p>Building five complete OPRA-style practice sets.</p>
        </section>
      </template>

      <Script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" strategy="beforeInteractive" />
      <Script src="/opra-app.js" strategy="afterInteractive" />
    </>
  );
}
