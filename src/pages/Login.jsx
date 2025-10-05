import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { auth } from "../lib/auth";
import { title } from "../lib/format";

export default function Login(){
  title("Login");
  const [users,setUsers]=useState([]);
  const [rolesMap,setRolesMap]=useState({});

  useEffect(()=>{
    Promise.all([
      api.get("/api/users?size=100"),
      api.get("/api/roles?size=100"),
    ]).then(async ([u])=>{
      setUsers(u.data.data);
      const map = {};
      for(const it of u.data.data){
        const r = await api.get(`/api/user-roles/user/${it.id}`);
        map[it.id] = r.data.map(x=>x.roleId); 
      }

      const codes = {};
      const allRoles = (await api.get("/api/roles?size=100")).data.data;
      for(const [uid, roleIds] of Object.entries(map)){
        codes[uid] = roleIds.map(id => allRoles.find(r=>r.id===id)?.code).filter(Boolean);
      }
      setRolesMap(codes);
    });
  },[]);

  const onChoose = (u) => {
    auth.set({...u, roles: rolesMap[u.id] || []});
    location.href = "/";
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="card w-[460px]">
        <div className="text-lg font-semibold mb-4">Sign in (Demo)</div>
        <p className="text-sm text-gray-600 mb-4">Pilih user untuk simulasi login (role akan terbaca otomatis).</p>
        <div className="space-y-2 max-h-80 overflow-auto">
          {users.map(u=>(
            <button key={u.id} onClick={()=>onChoose(u)}
              className="w-full text-left border rounded-xl p-3 hover:bg-gray-50">
              <div className="font-medium">{u.fullName || u.email}</div>
              <div className="text-xs text-gray-600">{(rolesMap[u.id]||[]).join(", ") || "—"}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
