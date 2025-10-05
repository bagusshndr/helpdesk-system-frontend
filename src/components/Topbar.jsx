export default function Topbar({ title }){
  return (
    <header className="h-16 border-b bg-white flex items-center px-6">
      <h1 className="text-lg font-semibold">{title}</h1>
    </header>
  );
}
