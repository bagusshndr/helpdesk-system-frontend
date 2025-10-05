import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { api } from "../../lib/api";
import { auth } from "../../lib/auth";
import { fmtDate, title as setTitle } from "../../lib/format";
import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

export default function TicketDetail(){
  const id = location.pathname.split("/").pop();
  const me = auth.get();
  const isAgent = auth.isAgent();
  const [t,setT]=useState(null);
  const [comment,setComment]=useState("");
  const [assign,setAssign]=useState({ assigneeId: me?.id, assignedBy: me?.id, note:"" });
  const [newStatus,setNewStatus]=useState("IN_PROGRESS");

  const load = async () => {
    const r = await api.get(`/api/tickets/${id}`);
    setT(r.data);
    setTitle(r.data.title);
  };
  useEffect(() => { load(); }, []);

  const addComment = async ()=>{
    await api.post(`/api/tickets/${id}/comments`, { authorId: me.id, body: comment });
    setComment(""); alert("Comment added.");
  };
  const doAssign = async ()=>{
    await api.post(`/api/tickets/${id}/assign`, assign);
    alert("Assigned."); load();
  };
  const changeStatus = async ()=>{
    await api.post(`/api/tickets/${id}/status`, { newStatus, changedBy: me.id, note:"" });
    alert("Status updated."); load();
  };

  if(!t) return <Layout title="Ticket"><div className="card">Loading...</div></Layout>;

  return (
    <Layout title={`Ticket #${t.id}`}>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-lg">{t.title}</div>
              <div className="flex gap-2">
                <StatusBadge value={t.statusCode} />
                <PriorityBadge value={t.priorityCode} />
              </div>
            </div>
            <div className="text-sm text-gray-600 mt-2">{t.description}</div>
            <div className="grid grid-cols-4 gap-4 text-sm mt-4">
              <Field label="Requester" value={t.requesterId}/>
              <Field label="Assignee" value={t.currentAssigneeId || "-"} />
              <Field label="Due Date" value={fmtDate(t.dueDate)} />
              <Field label="Created" value={fmtDate(t.createdAt)} />
            </div>
          </div>

          <div className="card">
            <div className="font-semibold mb-2">Add Comment</div>
            <textarea className="w-full border rounded-lg px-3 py-2 h-28" value={comment} onChange={e=>setComment(e.target.value)} />
            <div className="mt-2">
              <button onClick={addComment} className="rounded-lg bg-black text-white px-4 py-2">Submit</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {isAgent && (
            <div className="card space-y-2">
              <div className="font-semibold">Assign Ticket</div>
              <label className="text-sm text-gray-600">Assignee ID</label>
              <input className="border rounded-lg px-3 py-2" value={assign.assigneeId||""} onChange={e=>setAssign(a=>({...a,assigneeId: Number(e.target.value)}))}/>
              <button onClick={doAssign} className="rounded-lg bg-gray-900 text-white px-3 py-2 w-full">Assign</button>
            </div>
          )}
          <div className="card space-y-2">
            <div className="font-semibold">Change Status</div>
            <select className="border rounded-lg px-3 py-2 w-full" value={newStatus} onChange={e=>setNewStatus(e.target.value)}>
              <option>OPEN</option><option>IN_PROGRESS</option><option>CLOSED</option><option>OVERDUE</option>
            </select>
            <button onClick={changeStatus} className="rounded-lg bg-gray-900 text-white px-3 py-2 w-full">Update</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
function Field({label, value}){ return (
  <div><div className="text-xs text-gray-500">{label}</div><div className="font-medium">{value}</div></div>
)}
