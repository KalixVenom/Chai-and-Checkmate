/* ============================================================================
   CHAI & CHECKMATE — Supabase REST Configuration Helper
   Zero-dependency helper for syncing accounts, roles, rankings, tournaments,
   puzzles, and courses live across every visitor's browser.
   ============================================================================ */

(function () {
  const SUPABASE_URL = 'https://cjwogvrqxkobforcgxau.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_d7koGMS3SKUqsBa2osZJ6Q_Uz0KWDRV';

  function isConfigured() {
    return /^https:\/\//.test(SUPABASE_URL) && !!SUPABASE_KEY;
  }

  async function request(path, options = {}) {
    if (!isConfigured()) return null;
    const headers = Object.assign({
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json'
    }, options.headers || {});

    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, Object.assign({}, options, { headers }));
    if (!res.ok) {
      let msg = `Supabase HTTP ${res.status}`;
      try {
        const err = await res.json();
        msg = err.message || err.hint || err.details || msg;
      } catch (_) {}
      throw new Error(msg);
    }
    const text = await res.text();
    if (!text) return null;
    try { return JSON.parse(text); } catch (_) { return null; }
  }

  window.CCSupabase = {
    url: SUPABASE_URL,
    key: SUPABASE_KEY,
    isConfigured,
    request
  };
})();
