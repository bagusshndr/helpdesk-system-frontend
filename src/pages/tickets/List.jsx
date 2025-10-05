import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { api } from "../../lib/api";
import { auth } from "../../lib/auth";
import { title } from "../../lib/format";
import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

export default function TicketList(){
  title("Tickets");
  const me = auth.get();
  const isAgent = auth.isAgent();
  const [rows,setRows]=useState([]);
  const [total,setTotal]=useState(0);
  const [query,setQuery]=useState({ page:1, size:20, status:"", priority:"", search:"" });

  const load = async ()=>{
    const params = { ...query };
    if(!isAgent) params.requesterId = me?.id;
    const r = await api.get("/api/tickets",{ params });
    setRows(r.data.data);
    setTotal(r.data.total);
  };
  useEffect(() => { load(); }, [query.page, query.size, query.status, query.priority, query.search]);

  return (
    <Layout title="Tickets">
      <div className="card">
        <div className="flex gap-2 mb-3">
          <input className="border rounded-lg px-3 py-2 w-56" placeholder="Search title/desc" value={query.search||""}
                 onChange={e=>setQuery(q=>({...q, page:1, search:e.target.value}))}/>
          <select className="border rounded-lg px-3 py-2" value={query.status||""}
                  onChange={e=>setQuery(q=>({...q, page:1, status:e.target.value}))}>
            <option value="">All Status</option>
            <option>OPEN</option><option>IN_PROGRESS</option><option>CLOSED</option><option>OVERDUE</option>
          </select>
          <select className="border rounded-lg px-3 py-2" value={query.priority||""}
                  onChange={e=>setQuery(q=>({...q, page:1, priority:e.target.value}))}>
            <option value="">All Priority</option>
            <option>LOW</option><option>MEDIUM</option><option>HIGH</option>
          </select>
          <a className="ml-auto inline-flex items-center px-3 py-2 rounded-lg bg-black text-white text-sm"
             href="/tickets/create">+ Create Ticket</a>
        </div>
        <table className="table">
          <thead>
            <tr className="text-left text-xs text-gray-500">
              <th>Title</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Due</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(t=>(
              <tr key={t.id} className="bg-white shadow rounded-xl">
                <td className="px-4 py-3"><a className="font-medium hover:underline" href={`/tickets/${t.id}`}>{t.title}</a></td>
                <td className="px-4 py-3"><StatusBadge value={t.statusCode}/></td>
                <td className="px-4 py-3"><PriorityBadge value={t.priorityCode}/></td>
                <td className="px-4 py-3">{t.currentAssigneeId||"-"}</td>
                <td className="px-4 py-3">{t.dueDate ? new Date(t.dueDate).toLocaleString() : "-"}</td>
              </tr>
            ))}
            {rows.length===0 && <tr><td className="px-4 py-6 text-sm text-gray-500" colSpan={5}>No tickets.</td></tr>}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
