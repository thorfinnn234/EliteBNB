export const NETWORK_ERROR_MESSAGE =
  "Can't reach the EliteBNB server. Check your connection and try again.";

/**
 * Extracts a renderable error string from an Axios error. Backends may return
 * `{ message }`, `{ error }`, a plain string, or an object React cannot render.
 * Requests that never got a response (server down, CORS, offline) get a clear
 * connection message instead of the generic fallback.
 */
export function getApiErrorMessage(error, fallback) {
  if (error?.request && !error?.response) {
    return NETWORK_ERROR_MESSAGE;
  }

  const responseData = error?.response?.data;

  return (
    responseData?.message ||
    responseData?.error ||
    (typeof responseData === "string" && responseData) ||
    fallback
  );
}
