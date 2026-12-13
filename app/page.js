import Link from "next/link";
import BuildLog from "../components/build-log";
import IndexList from "../components/index-list";
import TransitMap from "../components/transit-map";
import { metaFor } from "../lib/library";
import { topics } from "../lib/guides";
import { commonTasks, learningPath, symptoms } from "../lib/path";
import { pageMetadata } from "../lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Deploy | Vercel deployment guides",
    description: "Independent, practical guides to deploying Next.js websites with Vercel: first deployments, domains, environment variables, previews, troubleshooting, and SEO.",
    path: "/",
  }),
  title: { absolute: "Deploy | Vercel deployment guides" },
};

const taskItems = commonTasks.map((task) => ({
  href: task.href,
  title: task.title,
  description: task.description,
  meta: metaFor(task.href),
}));

const symptomItems = symptoms.map((item) => ({
  href: item.href,
  title: item.symptom,
  meta: metaFor(item.href),
}));

const topicItems = Object.entries(topics).map(([slug, topic]) => ({
  href: `/topics/${slug}`,
  title: topic.title,
  description: topic.blurb,
  meta: metaFor(`/topics/${slug}`),
}));

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Get your Next.js site live on Vercel, then keep it running.</h1>
            <p className="lead">
              Step-by-step guides for deploying, configuring, and maintaining a Next.js site, plus fixes for the errors that
              appear only after release.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/start">
                Start the learning path
              </Link>
              <Link className="text-link draw-link" href="/guides">
                Browse all guides
              </Link>
            </div>
            <p className="hero-note">An independent guide. Not affiliated with or endorsed by Vercel.</p>
          </div>
          <div className="hero-visual">
            <BuildLog />
          </div>
        </div>
      </section>

      <section className="route-band" aria-labelledby="route-heading">
        <div className="container route-band-grid">
          <div className="route-band-copy">
            <h2 id="route-heading">A release is a route, not a button.</h2>
            <p>
              Every commit leaves from Push and arrives at Production or a Preview. Each stop links to the guide for that
              step, so you can start where your release is stuck.
            </p>
          </div>
          <TransitMap />
        </div>
      </section>

      <section className="container section" aria-labelledby="tasks-heading">
        <div className="section-head">
          <h2 id="tasks-heading">Find the task in front of you</h2>
          <p>Each guide covers one job from start to finish.</p>
        </div>
        <IndexList items={taskItems} />
      </section>

      <section className="container section" aria-labelledby="symptoms-heading">
        <div className="section-head">
          <h2 id="symptoms-heading">Something is broken</h2>
          <p>Start from what you see. Each article shows how to confirm the cause, then how to fix it.</p>
        </div>
        <IndexList items={symptomItems} />
      </section>

      <section className="container section" aria-labelledby="path-heading">
        <div className="section-head">
          <h2 id="path-heading">From first deploy to a site you can maintain</h2>
          <p>Six stages, in order. Skip ahead when you already know a step.</p>
        </div>
        <ol className="rail home-path-rail">
          {learningPath.map((stage) => (
            <li key={stage.title}>
              <h3>{stage.title}</h3>
              <p className="rail-note">{stage.goal}</p>
            </li>
          ))}
        </ol>
        <p className="section-footer">
          <Link className="text-link draw-link" href="/start">
            Follow the full path
          </Link>
        </p>
      </section>

      <section className="container section" aria-labelledby="topics-heading">
        <div className="section-head">
          <h2 id="topics-heading">Browse by topic</h2>
        </div>
        <IndexList items={topicItems} />
      </section>

      <section className="closing">
        <div className="container closing-inner">
          <div>
            <h2>Make your next release boring.</h2>
            <p>Start with the first deploy. Come back to the guide for whatever breaks next.</p>
          </div>
          <Link className="button button-inverse" href="/start">
            Start the learning path
          </Link>
        </div>
      </section>
    </>
  );
}
