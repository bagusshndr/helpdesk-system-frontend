import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { api } from "../lib/api";
import { auth } from "../lib/auth";
import { title } from "../lib/format";
import StatTile from "../components/StatTile";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";

const COLORS = ["#3b82f6","#f59e0b","#10b981","#ef4444","#8b5cf6","#06b6d4"];

export default function Dashboard(){
  title("Dashboard");
  const me = auth.get();
  const isAgent = auth.isAgent();

  const [byStatus,setByStatus]=useState([]);
  const [byPriority,setByPriority]=useState([]);
  const [overdue,setOverdue]=useState({total:0,open:0,inProgress:0,closed:0,overdue:0});
  const [queue,setQueue]=useState([]);

  useEffect(() => {
    (async () => {
      const params = auth.isAgent()
        ? { assigneeId: me?.id, status: "OPEN", size: 20 }
        : { requesterId: me?.id, status: "OPEN", size: 20 };

      const [s,p,o,q] = await Promise.all([
        api.get("/api/analytics/status"),
        api.get("/api/analytics/priority"),
        api.get("/api/analytics/overdue"),
        api.get("/api/tickets", { params }),
      ]);

      setByStatus(s.data);
      setByPriority(p.data);
      setOverdue(o.data);
      setQueue(q.data.data);
    })();
  }, []);

  return (
    <Layout title="Dashboard">
      <div className="grid grid-cols-4 gap-4">
        <StatTile label="Total Tickets" value={overdue.total}/>
        <StatTile label="Open" value={overdue.open}/>
        <StatTile label="In Progress" value={overdue.inProgress}/>
        <StatTile label="Overdue (open)" value={overdue.overdue}/>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card h-80">
          <div className="font-semibold mb-3">Tickets by Status</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie dataKey="count" data={byStatus} outerRadius={110} label={(e)=>e.key}>
                  {byStatus.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card h-80">
          <div className="font-semibold mb-3">Tickets by Priority</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byPriority}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="key" />
                <YAxis allowDecimals={false}/>
                <Tooltip />
                <Bar dataKey="count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">Work Queue {isAgent ? "(Assigned to me)" : "(My Open Tickets)"}</div>
        </div>
        <table className="table">
          <thead>
            <tr className="text-left text-xs text-gray-500">
              <th>Title</th><th>Status</th><th>Priority</th><th>Due</th><th>Requester</th>
            </tr>
          </thead>
          <tbody>
            {queue.map(t=>(
              <tr key={t.id} className="bg-white shadow rounded-xl">
                <td className="px-4 py-3">
                  <a href={`/tickets/${t.id}`} className="font-medium hover:underline">{t.title}</a>
                  <div className="text-xs text-gray-500">{t.id}</div>
                </td>
                <td className="px-4 py-3"><StatusBadge value={t.statusCode}/></td>
                <td className="px-4 py-3"><PriorityBadge value={t.priorityCode}/></td>
                <td className="px-4 py-3">{t.dueDate ? new Date(t.dueDate).toLocaleString(): "-"}</td>
                <td className="px-4 py-3">{t.requesterId}</td>
              </tr>
            ))}
            {queue.length===0 && <tr><td className="px-4 py-6 text-sm text-gray-500" colSpan={5}>No tickets.</td></tr>}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
