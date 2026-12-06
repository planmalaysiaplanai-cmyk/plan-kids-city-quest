(() => {
  const SUPABASE_URL = "https://obmhheoidfantnnpdtcl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Azygv_Ne8LmEzEh9VZVV1w_tGiAb_JI";
  const TABLE_URL = `${SUPABASE_URL}/rest/v1/game_results`;
  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  };

  function playerId() {
    const key = "planKidsLeaderboardPlayerId";
    let value = localStorage.getItem(key);
    if (!value) {
      value = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(key, value);
    }
    return value;
  }

  window.submitSupabaseResult9 = async (result) => {
    try {
      const response = await fetch(TABLE_URL, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify({ ...result, player_id: playerId() }),
      });
      return response.ok;
    } catch (_error) {
      return false;
    }
  };

  window.fetchSupabaseLeaderboard9 = async () => {
    const url = `${TABLE_URL}?select=nickname,mission,age_group,score,total,percentage,created_at&order=score.desc,percentage.desc,created_at.asc&limit=100`;
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error("Supabase leaderboard unavailable");
    return response.json();
  };
})();
