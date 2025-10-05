export const fmtDate = (s) => s ? new Date(s).toLocaleString() : "-";
export const title = (t) => document.title = t ? `Helpdesk • ${t}` : "Helpdesk";
