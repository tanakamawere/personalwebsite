import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About",
  "About Tanaka Mawere, a Zimbabwean medical doctor, software developer, entrepreneur and musician based in Harare.",
  site.aboutPhoto,
);

export default function Page() {
  return (
    <div className="about-journal site-shell">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${site.url}/about`,
          mainEntity: {
            "@type": "Person",
            "@id": `${site.url}/about#tanaka-mawere`,
            name: site.name,
            description: site.description,
            url: site.url,
            image: site.url + site.aboutPhoto,
            sameAs: site.social.slice(0, 3).map(([, url]) => url),
          },
        }}
      />
      <section className="about-intro" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">
            <span className="hello-dot"></span> The person behind the tabs
          </p>
          <h1 id="about-title">
            A few different hats.
            <br />
            <em>Still just me.</em>
            <span className="sunburst" aria-hidden="true">
              ✳
            </span>
          </h1>
          <p className="about-lead">
            I’m {site.name}, a Zimbabwean medical doctor, software developer,
            entrepreneur and musician based in {site.location}.
          </p>
          <p>
            I like making useful things, figuring things out, and following an
            interesting idea a little further than I probably should.
          </p>
          <p>
            Medicine, software, music, writing. It all finds a home here. I
            pretend to exercise at times.
          </p>
          <a className="journal-button" href={"mailto:" + site.email}>
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
        <figure className="about-portrait">
          <Image
            src={site.aboutPhoto}
            alt="Tanaka Mawere smiling"
            width={3264}
            height={2448}
            quality={85}
            sizes="(max-width: 620px) 85vw, 470px"
            fetchPriority="high"
            loading="eager"
          />
          <figcaption className="photo-scribble">
            a face to all those interests :)
          </figcaption>
        </figure>
      </section>
      <section className="about-chapters" aria-labelledby="chapters-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Same person. Different worlds.</p>
            <h2 id="chapters-title">
              The things I keep coming <em>back to.</em>
            </h2>
          </div>
        </div>
        <div className="about-chapter-grid">
          <article className="about-chapter">
            <Image
              src="/assets/img/dev_fest.png"
              alt="Tanaka at a developer event"
              width={640}
              height={440}
              sizes="(max-width: 620px) 85vw, 350px"
            />
            <div>
              <p className="eyebrow">01 / Building</p>
              <h3>Code & curiosity</h3>
              <p>
                Started with Python (like everyone else), moved to Java for
                Android, and settled on C# and .NET for everything.
              </p>
              <Link className="journal-text-link" href="/projects">
                Things I’m building <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
          <article className="about-chapter">
            <Image
              src="/assets/img/me_medicine.jpg"
              alt="Tanaka in medical attire"
              width={640}
              height={440}
              sizes="(max-width: 620px) 85vw, 350px"
            />
            <div>
              <p className="eyebrow">02 / Medicine</p>
              <h3>People come first</h3>
              <p>
                I am a doctor now! I’m especially interested in where healthcare
                and technology meet, and how useful software can support the
                work of caring for people.
              </p>
              <Link className="journal-text-link" href="/projects/medbase">
                Explore Medbase <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
          <article className="about-chapter">
            <Image
              src="/assets/img/music2.jpg"
              alt="Tanaka making music"
              width={640}
              height={440}
              sizes="(max-width: 620px) 85vw, 350px"
            />
            <div>
              <p className="eyebrow">03 / Music</p>
              <h3>A little rhythm</h3>
              <p>
                I play keyboard and bass. I then pretend to know what I’m doing
                on the drums, acoustic guitar, marimba, and in singing.
              </p>
              <span className="photo-scribble">
                always room for another instrument
              </span>
            </div>
          </article>
        </div>
      </section>
      <section className="about-footnote">
        <div>
          <p className="eyebrow">A few tools in the bag</p>
          <h2>
            Different skills.
            <br />
            <em>Shared curiosity.</em>
          </h2>
        </div>
        <div>
          <div className="skill-notes">
            {site.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <p>
            I also write about faith, health, technology, and the little things
            I notice along the way.
          </p>
          <Link className="journal-text-link" href="/writing">
            Step into the notebook <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <section className="projects-contact">
        <div>
          <p className="eyebrow">Keep the conversation going</p>
          <h2>
            Good to <em>meet you.</em>
          </h2>
        </div>
        <a className="journal-button" href={"mailto:" + site.email}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
}
