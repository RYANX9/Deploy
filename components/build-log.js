import { Fragment } from "react";

const lines = [
  ["command", "$ git push origin main"],
  ["muted", "Vercel is building main at 3f9c2e1"],
  ["muted", "Installing dependencies"],
  ["command", "$ npm run build"],
  ["ok", "Compiled successfully"],
  ["muted", "Generating static pages"],
  ["", ""],
  ["muted", "Route                    Render"],
  ["", "/                        static"],
  ["", "/guides/[slug]           static"],
  ["", "/articles/[slug]         static"],
  ["", "/api/health             dynamic"],
  ["", ""],
  ["ok", "Live at https://your-site.vercel.app"],
];

export default function BuildLog() {
  return (
    <div className="build-log">
      <div className="build-log-head">
        <span className="build-log-title">Production deployment</span>
        <span className="build-status">Ready</span>
      </div>
      <pre className="build-log-body" tabIndex={0}>
        {lines.map(([kind, text], index) => (
          <Fragment key={index}>
            <span className={kind ? `build-line build-line-${kind}` : "build-line"}>{text}</span>
            {"\n"}
          </Fragment>
        ))}
      </pre>
      <p className="build-log-foot">Example output. Routes and timings in your build will differ.</p>
    </div>
  );
}
