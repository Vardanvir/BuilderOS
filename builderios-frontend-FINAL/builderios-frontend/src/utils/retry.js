/**
 * Retry an async fn up to `attempts` times with exponential backoff.
 * Only retries on network errors or 5xx responses — never on 4xx.
 */
export const withRetry = async (fn, attempts = 3, delayMs = 400) => {
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      const status = err?.response?.status;
      const isRetryable = !status || status >= 500; // network error or server error
      if (!isRetryable || i === attempts - 1) throw err;
      await new Promise(r => setTimeout(r, delayMs * Math.pow(2, i)));
    }
  }
};

/** Normalize any axios/fetch error into a display message */
export const normalizeError = (err) => {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.message === 'Network Error') return 'Cannot reach server. Check your connection.';
  if (err?.code === 'ECONNABORTED') return 'Request timed out. Try again.';
  return err?.message || 'Something went wrong';
};
