const features = [
  {
    number: "01",
    title: "Meet your people",
    description: "Discover students across VIT and find people who share your interests.",
  },
  {
    number: "02",
    title: "Build real connections",
    description: "Create your profile, show your personality, and connect at your own pace.",
  },
  {
    number: "03",
    title: "A campus-first space",
    description: "A community experience designed around student life at VIT.",
  },
];

export default function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/" aria-label="Gazebo home">
          <span className="brand-mark">g.</span>
          <span>gazebo<span className="brand-dot">.vit</span></span>
        </a>
        <span className="nav-note">MADE FOR CAMPUS LIFE</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="live-dot" /> THE VIT STUDENT COMMUNITY</div>
        <h1>Your campus.<br /><em>Your circle.</em></h1>
        <p className="hero-copy">
          Meet people, discover shared interests, and make your VIT experience
          more connected — one conversation at a time.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#about">Explore Gazebo <span aria-hidden="true">↗</span></a>
          <span className="launch-note">A new way to connect on campus.</span>
        </div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-spark">✳</div>
      </section>

      <section className="intro" id="about">
        <div className="section-kicker">A LITTLE LESS SCROLLING. A LITTLE MORE CONNECTING.</div>
        <div className="intro-grid">
          <h2>Campus life is<br />better <em>together.</em></h2>
          <p>Gazebo.vit is being built as a student-focused space to help the VIT community discover one another and create meaningful connections.</p>
        </div>
      </section>

      <section className="features" aria-label="Gazebo features">
        {features.map((feature) => (
          <article className="feature" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer>
        <a className="brand footer-brand" href="/"><span className="brand-mark">g.</span><span>gazebo<span className="brand-dot">.vit</span></span></a>
        <span>Built for student connections.</span>
      </footer>
    </main>
  );
}