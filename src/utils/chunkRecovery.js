const CHUNK_RELOAD_STORAGE_KEY = 'vh_chunk_reload_state';
const CACHE_BUST_PARAM = '_vh_r';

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
 * automatic reload per build (and per failing chunk) without infinite loops.
 */
function getCurrentBuildId() {
  if (typeof document === 'undefined') return 'server';
  const entryScript = document.querySelector('script[type="module"][src*="/assets/index-"]');
  return entryScript?.getAttribute('src') || window.location.pathname || 'default';
}

/**
 * Remove our temporary cache-busting query parameter after recovery reload so
 * canonical URLs and browser history remain clean.
 */
export function stripCacheBustParam() {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has(CACHE_BUST_PARAM)) {
      url.searchParams.delete(CACHE_BUST_PARAM);
      window.history.replaceState(window.history.state, '', url.toString());
    }
  } catch {
    // Ignore invalid URL edge cases
  }
}

/**
 * Navigate with a temporary cache-busting parameter so browser cache and
 * GitHub Pages edge cache (max-age=600) serve the fresh entry HTML & chunk hashes.
 */
export function forceCacheBustedReload() {
  if (typeof window === 'undefined') return;
  try {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set(CACHE_BUST_PARAM, String(Date.now()));
    window.location.replace(nextUrl.toString());
  } catch {
    window.location.reload();
  }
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
    forceCacheBustedReload();
    return true;
  } catch {
    return false;
  }
}
