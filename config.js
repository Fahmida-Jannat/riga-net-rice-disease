// Public GitHub Pages mode deliberately has no remote inference server.
// For a local live demo, add ?api=http://127.0.0.1:8000 to the URL.
window.RIGANET_API_BASE = new URLSearchParams(window.location.search).get("api") || "";
