import { NavLink } from "react-router-dom";
import { auth } from "../lib/auth";
import { HomeIcon, ClipboardDocumentListIcon, PlusCircleIcon, ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Sidebar(){
  const me = auth.get();
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0 p-4 flex flex-col">
      <div className="text-xl font-semibold mb-6">Helpdesk</div>
      <nav className="space-y-1">
        <Item to="/" icon={<HomeIcon className="w-5 h-5" />}>Dashboard</Item>
        <Item to="/tickets" icon={<ClipboardDocumentListIcon className="w-5 h-5" />}>Tickets</Item>
        <Item to="/tickets/create" icon={<PlusCircleIcon className="w-5 h-5" />}>Create Ticket</Item>
      </nav>
      <div className="mt-auto text-xs text-gray-500">
        <div className="mb-2">Signed in as</div>
        <div className="font-medium">{me?.fullName || me?.email}</div>
        <div className="mb-3">{(me?.roles||[]).join(", ")}</div>
        <button className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          onClick={()=>{auth.clear(); location.href="/";}}>
          <ArrowLeftOnRectangleIcon className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
function Item({to, icon, children}){
  return (
    <NavLink to={to} className={({isActive}) =>
      `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${isActive?"bg-gray-100 text-gray-900":"text-gray-700 hover:bg-gray-50"}`
    }>{icon}{children}</NavLink>
  )
}
