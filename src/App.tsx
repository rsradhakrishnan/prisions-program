import { useEffect, useRef } from "react";
import { TextReveal } from "./components/ui/text-reveal";

const DONATE_URL =
  "https://iahv.networkforgood.com/projects/40270-prison-program";
const PROGRAM_URL = "https://www.prisonprogram.org/";
const VIDEO_URL = "https://www.youtube.com/watch?v=GzCjEzg6qXk";

const room = [
  {
    title: "Breathe",
    line: "Sudarshan Kriya breathing settles a nervous system braced for threat.",
  },
  {
    title: "Understand",
    line: "Practical knowledge for handling anger, fear, and craving as they rise.",
  },
  {
    title: "Practice",
    line: "A daily routine a person can keep in a cell, a dorm, or a home.",
  },
  {
    title: "Contribute",
    line: "Service to others, practised inside, carried out the gate.",
  },
];

const voices = [
  {
    quote:
      "This class should be mandatory for all inmates. This experience has helped me heal my inner-self… by getting rid of all the negative things I was holding on to.",
    name: "Program participant",
    role: "Grafton Correctional Institution, Ohio",
  },
  {
    quote:
      "Our inmates benefitted greatly from the breathing techniques. The relaxed state of mind it gave them put them more in control of themselves and less subject to the thousand daily provocations inherent in prison life.",
    name: "Peter A. Roemer, M.D.",
    role: "Psychiatrist, Department of Corrections, District of Columbia",
  },
  {
    quote:
      "…I like the woman I am finding in me.",
    name: "Program participant",
    role: "Northeast Pre-Release Center, Cleveland, Ohio",
  },
];

const results = [
  { figure: "81%", line: "better at controlling my temper" },
  { figure: "84%", line: "I am relaxed" },
  { figure: "79%", line: "able to cope with challenges" },
  { figure: "70%", line: "reduced desire for alcohol and drugs" },
  { figure: "68%", line: "hopeful about my future" },
];

export default function App() {
  const footerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("inview"); io.disconnect(); } },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="masthead">
        <div className="container">
          <a className="wordmark" href="#top" aria-label="Prison Program, home">
            Prison Program
          </a>
          <nav className="masthead-nav" aria-label="Page">
            <a href="#voices">Voices</a>
            <a href="#evidence">Evidence</a>
            <a href="#bring">Bring it inside</a>
            <a href={DONATE_URL}>Donate</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1>Inner freedom, taught inside prison</h1>
              <p className="lead">
                Breathwork and life skills for incarcerated people, and officers who guard them.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#bring">
                  Bring it to a facility
                </a>
                <a className="btn" href={DONATE_URL}>
                  Donate
                </a>
              </div>
            </div>
            <div
              className="hero-photo"
              data-slot="hero"
              data-alt="A Prison Program course in session: participants seated, eyes closed, breathing together"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Polygonal_sandstone_and_limestone_wall.jpg/1280px-Polygonal_sandstone_and_limestone_wall.jpg"
                srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Polygonal_sandstone_and_limestone_wall.jpg/960px-Polygonal_sandstone_and_limestone_wall.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Polygonal_sandstone_and_limestone_wall.jpg/1280px-Polygonal_sandstone_and_limestone_wall.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Polygonal_sandstone_and_limestone_wall.jpg/1920px-Polygonal_sandstone_and_limestone_wall.jpg 1920w"
                sizes="(max-width: 60rem) 100vw, 55vw"
                width={12000}
                height={8000}
                fetchPriority="high"
                alt="A dry laid wall of pale limestone blocks filling the frame in flat light"
              />
            </div>
          </div>
        </section>

        <section className="statement">
          <div className="container">
            <blockquote>
              <TextReveal
                text="Inside every culprit, there is a victim crying for help. That person is also a victim of ignorance, small-mindedness and lack of awareness."
                stagger={0.04}
                maxDuration={2.4}
              />
            </blockquote>
            <p className="attribution">
              Sri Sri Ravi Shankar, founder of the International Association
              for Human Values
            </p>
          </div>
        </section>

        <section className="room">
          <div className="container">
            <h2>What happens in the room</h2>
            <p className="lead">
              Stress Management and Rehabilitation Training, taught since
              1992 to incarcerated adults and youth, correctional officers,
              and people on parole.
            </p>
            <div className="rows">
              {room.map((item) => (
                <div className="row" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="voices" id="voices">
          <div className="container">
            <h2>In their words</h2>
            {voices.map((voice) => (
              <figure className="voice" key={voice.role}>
                <blockquote>{voice.quote}</blockquote>
                <figcaption>
                  {voice.name}, {voice.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="evidence" id="evidence">
          <div className="container">
            <h2>Quiet, measured</h2>
            <p className="lead">
              More than 800,000 people in 100 countries have taken the
              program, including over 20,000 in the United States. After the
              course, participants reported:
            </p>
            <div className="rows">
              {results.map((result) => (
                <div className="row result-row" key={result.line}>
                  <p>{result.line}</p>
                  <span className="figure">{result.figure}</span>
                </div>
              ))}
            </div>
            <p className="source-note">
              Reach and results as published by the program at
              prisonprogram.org. Confirm current figures with IAHV before
              official use.
            </p>
          </div>
        </section>

        <section className="window">
          <div className="container">
            <div className="window-text">
              <h2>The wall is real. So is the person behind it</h2>
              <p className="lead">
                Trauma does not respond to punishment. It responds to being
                met, breathed through, and released.
              </p>
              <p>
                <a href={VIDEO_URL}>Watch the program film</a>
              </p>
            </div>
          </div>
        </section>

        <section className="bring" id="bring">
          <div className="container">
            <h2>Bring stillness inside</h2>
            <div className="rows">
              <div className="row">
                <h3>Facilities</h3>
                <p>
                  Host a course for residents or staff.{" "}
                  <a href={PROGRAM_URL}>Start at prisonprogram.org</a>
                </p>
              </div>
              <div className="row">
                <h3>Donors</h3>
                <p>
                  Fund a course where budgets cannot.{" "}
                  <a href={DONATE_URL}>Give to the Prison Program</a>
                </p>
              </div>
              <div className="row">
                <h3>Volunteers</h3>
                <p>
                  Teach, assist, or open a door.{" "}
                  <a href={PROGRAM_URL}>Join through the program site</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" ref={footerRef}>
        <p className="footer-ghost" aria-hidden="true">
          {"inner freedom".split("").map((c, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {c === " " ? "\u00a0" : c}
            </span>
          ))}
        </p>
        <div className="container">
          <p className="footer-line">
            No one is only the worst thing
            <br />
            they have <em>done</em>
          </p>
          <nav className="footer-links" aria-label="Footer">
            <a href={DONATE_URL}>Donate</a>
            <a href={PROGRAM_URL}>prisonprogram.org</a>
            <a href="https://www.youtube.com/watch?v=GzCjEzg6qXk">
              Watch the film
            </a>
          </nav>
          <p className="footer-meta">
            Prison Program, a program of the International Association for
            Human Values. Content from us.iahv.org and prisonprogram.org.
          </p>
          <p className="footer-meta" data-credits>
            Photograph:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Polygonal_sandstone_and_limestone_wall.jpg">
              Joselodos (CC0, Wikimedia Commons)
            </a>
            , standing in until course photography is available.
          </p>
        </div>
      </footer>
    </>
  );
}
