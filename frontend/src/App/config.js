// The frontend and API are served from the same domain in production,
// so a relative path works on any deployment URL.
// For local development, set REACT_APP_API_BASE_URL=http://localhost:5000 in frontend/.env.local
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "/api";
