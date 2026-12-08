import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/entries";
import { StructuredData } from "@/components/structured-data";
import { getPosts } from "@/lib/content";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  "Tanaka Mawere | Doctor, Entrepreneur & Developer",
);

export default function Page() {
  return (
    <div className="journal-home">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
        }}
      />
      <section
        className="intro-section site-shell"
        aria-labelledby="intro-title"
      >
        <div className="intro-copy">
          <p className="eyebrow">
            <span className="hello-dot"></span> A few different hats. One
            curious human.
          </p>
          <h1 id="intro-title">
            Hey, I’m Tanaka
            <span className="sunburst" aria-hidden="true">
              ✳
            </span>
            <br />
            Glad you’re <em>here.</em>
          </h1>
          <p className="intro-description">
            Medical doctor. Solutions architect. Musician.
            <br />
            Occasional writer. Professional lane-switcher.
          </p>
          <p className="intro-note">
            This is my little corner of the internet — a home for the things I
            build, the ideas I’m figuring out, and a bit of life in between.
          </p>
          <div className="intro-actions">
            <Link className="journal-button" href="/projects">
              See what I’m building <span aria-hidden="true">↗</span>
            </Link>
            <Link className="journal-text-link" href="/about">
              A little about me <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="intro-location">
            <span aria-hidden="true">↳</span> Based in {site.location}. Curious
            about everywhere.
          </div>
        </div>
        <div className="intro-photo-stage">
          <span className="photo-scribble" aria-hidden="true">
            a face to the name ↴
          </span>
          <figure className="intro-photo">
            <Image
              src={site.homePhoto}
              alt="Tanaka Mawere outdoors in Zimbabwe"
              width={3456}
              height={3456}
              quality={85}
              sizes="(max-width: 620px) 85vw, (max-width: 900px) 40vw, 430px"
              fetchPriority="high"
              loading="eager"
            />
            <figcaption>
              <span>Medicine, code & a little music.</span>
              <span aria-hidden="true">☺</span>
            </figcaption>
          </figure>
          <div className="photo-stamp" aria-hidden="true">
            STILL
            <br />
            <em>figuring</em>
            <br />
            IT OUT.
          </div>
        </div>
      </section>
      <div className="interests-strip" aria-label="My interests">
        <div className="site-shell">
          <span>Medicine</span>
          <span aria-hidden="true">✳</span>
          <span>Technology</span>
          <span aria-hidden="true">✳</span>
          <span>Music</span>
          <span aria-hidden="true">✳</span>
          <span>Faith</span>
          <span aria-hidden="true">✳</span>
          <span>Everyday life</span>
        </div>
      </div>
      <section
        className="youtube-note site-shell"
        aria-labelledby="youtube-title"
      >
        <div>
          <p className="eyebrow">
            <span className="hello-dot" aria-hidden="true" /> On video
          </p>
          <h2 id="youtube-title">
            Cars, music &amp; <em>tech.</em>
          </h2>
        </div>
        <a className="journal-button" href={site.youtubeUrl}>
          Watch on YouTube <span aria-hidden="true">↗</span>
        </a>
      </section>
      <section
        className="journal-section site-shell"
        aria-labelledby="explore-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Make yourself at home</p>
            <h2 id="explore-title">
              A few places to <em>start.</em>
            </h2>
          </div>
          <p>
            Many interests.
            <br />
            Same underlying curiosity.
          </p>
        </div>
        <div className="explore-grid">
          <Link className="explore-card explore-build" href="/projects">
            <div className="explore-card-top">
              <span className="explore-icon" aria-hidden="true">
                &lt;/&gt;
              </span>
              <span className="card-number">01 / BUILD</span>
            </div>
            <h3>Things I’m building</h3>
            <p>
              Apps, experiments, and ideas that made it out of my head and into
              the world.
            </p>
            <span className="explore-link">
              Explore the projects <span aria-hidden="true">↗</span>
            </span>
          </Link>
          <Link className="explore-card explore-write" href="/writing">
            <div className="explore-card-top">
              <span className="explore-icon" aria-hidden="true">
                ✎
              </span>
              <span className="card-number">02 / THINK</span>
            </div>
            <h3>Thinking out loud</h3>
            <p>
              Longer reads on faith, health, technology, and this whole
              being-human thing.
            </p>
            <span className="explore-link">
              Read the writing <span aria-hidden="true">↗</span>
            </span>
          </Link>
          <Link className="explore-card explore-life" href="/thoughts">
            <div className="explore-card-top">
              <span className="explore-icon" aria-hidden="true">
                ☁
              </span>
              <span className="card-number">03 / WANDER</span>
            </div>
            <h3>The little thoughts</h3>
            <p>
              Small observations. Half-formed ideas. The stuff that doesn’t need
              a whole article.
            </p>
            <span className="explore-link">
              Wander through <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </div>
      </section>
      <section
        className="writing-section"
        id="recent-posts"
        aria-labelledby="writing-title"
      >
        <div className="site-shell journal-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From the notebook</p>
              <h2 id="writing-title">
                Recently on my <em>mind.</em>
              </h2>
            </div>
            <Link className="journal-text-link" href="/writing">
              All the writing <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="journal-posts">
            {getPosts()
              .slice(0, 3)
              .map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
          </div>
        </div>
      </section>
      <section
        className="about-note site-shell"
        aria-labelledby="about-note-title"
      >
        <div className="about-note-photo">
          <Image
            src={site.aboutPhoto}
            alt="Tanaka smiling"
            width={3264}
            height={2448}
            quality={85}
            sizes="(max-width: 620px) 85vw, 420px"
          />
          <span className="photo-scribble" aria-hidden="true">
            usually smiling :)
          </span>
        </div>
        <div>
          <p className="eyebrow">The person behind the tabs</p>
          <h2 id="about-note-title">
            Life’s too interesting
            <br />
            for just <em>one thing.</em>
          </h2>
          <p>
            I’m a doctor who writes code, a developer who plays music, and
            someone who occasionally pretends to exercise.
          </p>
          <p>
            I care about making useful things and sharing what I learn along the
            way. This site is where those different worlds meet.
          </p>
          <Link className="journal-text-link" href="/about">
            Here’s a bit more of my story <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <section
        className="hello-section site-shell"
        aria-labelledby="hello-title"
      >
        <div>
          <p className="eyebrow">Good things start with a conversation</p>
          <h2 id="hello-title">
            Have something in mind?
            <br />
            <em>Let’s talk.</em>
          </h2>
        </div>
        <a className="journal-button" href={"mailto:" + site.email}>
          Say hello <span aria-hidden="true">↗</span>
        </a>
        <span className="hello-doodle" aria-hidden="true">
          ✳
        </span>
      </section>
    </div>
  );
}
