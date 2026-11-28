// Shared loading, error and empty states so every page handles them the same way.
import { AlertTriangle, RotateCcw, SearchX } from 'lucide-react';

export function LoadingGrid({ count = 6, height = 300, className = 'grid-auto' }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton" style={{ height }} />
      ))}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state" role="alert">
      <AlertTriangle />
      <h3>The archive could not be read</h3>
      <p>{error?.message || 'Something went wrong.'}</p>
      {onRetry && (
        <button type="button" className="btn btn--small" onClick={onRetry}>
          <RotateCcw /> Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Nothing matches', children, onReset }) {
  return (
    <div className="state">
      <SearchX />
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {onReset && (
        <button type="button" className="btn btn--small" onClick={onReset}>
          Clear filters
        </button>
      )}
    </div>
  );
}
