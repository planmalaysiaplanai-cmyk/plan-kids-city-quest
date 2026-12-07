(() => {
  const SUPABASE_URL = "https://obmhheoidfantnnpdtcl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Azygv_Ne8LmEzEh9VZVV1w_tGiAb_JI";
  const TABLE_URL = `${SUPABASE_URL}/rest/v1/game_results`;
  const SESSION_URL = `${SUPABASE_URL}/rest/v1/competition_sessions`;
  const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" };
  function playerId() { const key = "planKidsLeaderboardPlayerId"; let value = localStorage.getItem(key); if (!value) { value = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; localStorage.setItem(key, value); } return value; }
  window.fetchActiveSession9 = async () => { const response = await fetch(`${SESSION_URL}?status=eq.live&select=id,name,status,started_at,ended_at&order=started_at.desc&limit=1`, { headers }); if (!response.ok) throw new Error("Session unavailable"); const rows = await response.json(); return rows[0] || null; };
  window.submitSupabaseResult9 = async (result) => { try { let session = null; try { session = await window.fetchActiveSession9(); } catch (_error) {} const response = await fetch(TABLE_URL, { method: "POST", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ ...result, session_id: session?.id || null, player_id: playerId() }) }); return response.ok; } catch (_error) { return false; } };
  window.fetchSupabaseLeaderboard9 = async (sessionId = null) => { const filter = sessionId ? `&session_id=eq.${encodeURIComponent(sessionId)}` : ""; const url = `${TABLE_URL}?select=nickname,mission,age_group,score,total,percentage,created_at,session_id&order=score.desc,percentage.desc,created_at.asc&limit=100${filter}`; const response = await fetch(url, { headers }); if (!response.ok) throw new Error("Supabase leaderboard unavailable"); return response.json(); };
})();
