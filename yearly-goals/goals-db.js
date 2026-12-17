// Database functions for goals. Needs supabaseClient.js loaded first.

async function requireLogin() {
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.href = "login.html";
    return false;
  }
  return true;
}

async function dbLoadGoals(year) {
  const { data, error } = await db
    .from("goals")
    .select("*")
    .eq("year", year)
    .order("created_at", { ascending: true });
  if (error) { console.error(error); return []; }
  return data;
}

async function dbAddGoal(year, text) {
  const { data, error } = await db
    .from("goals")
    .insert({ year, text })
    .select()
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

async function dbUpdateGoal(id, fields) {
  const { error } = await db.from("goals").update(fields).eq("id", id);
  if (error) console.error(error);
}

async function dbDeleteGoal(id) {
  const { error } = await db.from("goals").delete().eq("id", id);
  if (error) console.error(error);
}

async function dbDeleteDone(year) {
  const { error } = await db.from("goals").delete().eq("year", year).eq("done", true);
  if (error) console.error(error);
}

async function dbLoadHistory(year) {
  const { data, error } = await db
    .from("goals")
    .select("*")
    .lt("year", year)
    .order("year", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) { console.error(error); return []; }
  return data;
}

async function logout() {
  await db.auth.signOut();
  location.href = "login.html";
}
