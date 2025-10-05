import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
export default function Layout({title, children}){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <Topbar title={title}/>
          <div className="p-6 space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
