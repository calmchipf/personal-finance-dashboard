export default function LoadState({ status, error, onRetry, children }) {
  if (status === 'loading') return <p role="status">Loading transactions...</p>;
  if (status === 'error') return <div role="alert"><p>{error}</p><button onClick={() => onRetry()}>Retry</button></div>;
  return children;
}

