export function LoadingView() {
  return (
    <div className="statusView" role="status" aria-live="polite">
      <div className="statusView__boardTicker">
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <p>Pulling up available stays…</p>
    </div>
  );
}

export function ErrorView({ message, onRetry }) {
  return (
    <div className="statusView statusView--error" role="alert">
      <p className="statusView__title">The hotel list didn't load.</p>
      <p className="statusView__detail">{message}</p>
      <button type="button" className="statusView__retry" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export function EmptyView({ onReset }) {
  return (
    <div className="statusView">
      <p className="statusView__title">No hotels match those filters.</p>
      <p className="statusView__detail">Try widening your price range or clearing a filter.</p>
      <button type="button" className="statusView__retry" onClick={onReset}>
        Reset filters
      </button>
    </div>
  );
}
