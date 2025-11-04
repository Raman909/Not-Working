import './App.css';

function StarField() {
  const stars = Array.from({ length: 50 }).map((_, i) => {
    const left = Math.floor((((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1 * 100);
    const top = Math.floor((((Math.cos(i * 78.233) * 12345.6789) % 1) + 1) % 1 * 100);
    const delay = (i % 20) * 0.15;
    return <span key={i} className="star" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }} />;
  });
  return <div className="sky" aria-hidden>{stars}</div>;
}

function ProgressBar() {
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100}>
      <div className="bar" />
    </div>
  );
}

export default function App() {
  return (
    <div className="wrap">
      <div className="grid" />
      <StarField />
      <main className="card" role="status" aria-live="polite">
        <div className="row">
          <span className="glow-dot" aria-hidden />
          <span className="chip">Work in Progress</span>
        </div>
        <h1 className="title">So sorry — I am working on this project</h1>
        <p className="desc">
          This page is a placeholder for the live/git link while the project is under development.
        </p>
        <ProgressBar />
      </main>
    </div>
  );
}
