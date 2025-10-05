export const auth = {
  set(user){ localStorage.setItem("me", JSON.stringify(user)); },
  get(){ try { return JSON.parse(localStorage.getItem("me")) } catch { return null } },
  clear(){ localStorage.removeItem("me"); },
  isAgent(){ return (auth.get()?.roles || []).includes("AGENT"); }
};