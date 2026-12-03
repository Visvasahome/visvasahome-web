const CHUNK_RELOAD_STORAGE_KEY = 'vh_chunk_reload_state';

/**
 * Return true when an error represents a failed lazy-loaded JS/CSS chunk fetch
 * (typically caused by stale cached HTML after a new deployment).
 */
export function isChunkLoadError(error) {
  const msg = String(error?.message || error || '');
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    error?.name === 'ChunkLoadError'
  );
}

/**
 * Identify the active deployed entry bundle hash so we allow at most one
 * automatic reload per build (and per failing URL) without infinite loops.
 */
function getCurrentBuildId() {
  if (typeof document === 'undefined') return 'server';
  const entryScript = document.querySelector('script[type="module"][src*="/assets/index-"]');
  return entryScript?.getAttribute('src') || window.location.pathname || 'default';
}

/**
 * Reload the page at most once for the current deployed build or failing chunk.
 * Returns true if a reload was initiated, false if already attempted.
 */
export function reloadOncePerBuild(failedSource = '') {
  if (typeof window === 'undefined') return false;
  const buildId = getCurrentBuildId();

  try {
    const raw = window.sessionStorage.getItem(CHUNK_RELOAD_STORAGE_KEY);
    const prev = raw ? JSON.parse(raw) : null;
    const prevTargets = Array.isArray(prev?.targets) ? prev.targets : [];

    if (prev?.buildId === buildId || (failedSource && prevTargets.includes(failedSource))) {
      return false;
    }

    const nextTargets = failedSource ? [...prevTargets, failedSource] : prevTargets;
    window.sessionStorage.setItem(
      CHUNK_RELOAD_STORAGE_KEY,
      JSON.stringify({ buildId, targets: nextTargets }),
    );
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}
