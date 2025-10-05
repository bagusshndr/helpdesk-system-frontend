import { useState } from "react";
import Layout from "../../components/Layout";
import { api } from "../../lib/api";
import { auth } from "../../lib/auth";
import { title } from "../../lib/format";

export default function TicketCreate(){
  title("Create Ticket");
  const me = auth.get();
  const [form,setForm]=useState({ title:"", description:"", priorityCode:"MEDIUM", category:"" });
  const onSubmit = async (e)=>{
    e.preventDefault();
    const payload = { ...form, requesterId: me.id };
    const r = await api.post("/api/tickets", payload);
    location.href = `/tickets/${r.data.id}`;
  }
  return (
    <Layout title="Create Ticket">
      <form onSubmit={onSubmit} className="card space-y-3 max-w-2xl">
        <div>
          <label className="text-sm text-gray-600">Title</label>
          <input required className="mt-1 w-full border rounded-lg px-3 py-2"
                 value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Description</label>
          <textarea required className="mt-1 w-full border rounded-lg px-3 py-2 h-36"
                    value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Priority</label>
            <select className="mt-1 w-full border rounded-lg px-3 py-2"
                    value={form.priorityCode} onChange={e=>setForm({...form,priorityCode:e.target.value})}>
              <option>LOW</option><option>MEDIUM</option><option>HIGH</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <input className="mt-1 w-full border rounded-lg px-3 py-2"
                   value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>
          </div>
        </div>
        <div className="pt-2">
          <button className="rounded-lg bg-black text-white px-4 py-2">Create</button>
        </div>
      </form>
    </Layout>
  )
}
