// Free Global Hit Counter Service using counterapi.dev with local persistence fallback

const COUNTER_NAMESPACE = 'barajatri_nacha_app';
const COUNTER_KEY = 'visitors';
const STORAGE_KEY = 'barajatri_visitor_count_cache';
const VISITED_SESSION_KEY = 'barajatri_has_visited_session';

export async function fetchAndIncrementVisitorCount(): Promise<number> {
  // Check if cached locally first
  const localVal = localStorage.getItem(STORAGE_KEY);
  let count = localVal ? parseInt(localVal, 10) : 8492;

  const hasVisitedThisSession = sessionStorage.getItem(VISITED_SESSION_KEY);

  try {
    // Determine endpoint: if first time in session, increment ('up'), otherwise just read ('get')
    const action = hasVisitedThisSession ? 'get' : 'up';
    const response = await fetch(
      `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}/${action}`
    );

    if (response.ok) {
      const data = await response.json();
      if (typeof data.count === 'number' && data.count > 0) {
        count = data.count;
        localStorage.setItem(STORAGE_KEY, count.toString());
        sessionStorage.setItem(VISITED_SESSION_KEY, 'true');
        return count;
      }
    }
  } catch (err) {
    console.log('Counter API offline or restricted, using fallback counter:', err);
  }

  // Fallback if network or API blocked: increment local count once per session
  if (!hasVisitedThisSession) {
    count += 1;
    localStorage.setItem(STORAGE_KEY, count.toString());
    sessionStorage.setItem(VISITED_SESSION_KEY, 'true');
  }

  return count;
}
