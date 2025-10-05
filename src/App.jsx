import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TicketList from "./pages/tickets/List";
import TicketCreate from "./pages/tickets/Create";
import TicketDetail from "./pages/tickets/Detail";
import { auth } from "./lib/auth";

function Private({ children }){
  const me = auth.get();
  if(!me) return <Navigate to="/login" replace/>;
  return children;
}

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/" element={<Private><Dashboard/></Private>} />
        <Route path="/tickets" element={<Private><TicketList/></Private>} />
        <Route path="/tickets/create" element={<Private><TicketCreate/></Private>} />
        <Route path="/tickets/:id" element={<Private><TicketDetail/></Private>} />
      </Routes>
    </BrowserRouter>
  );
}
