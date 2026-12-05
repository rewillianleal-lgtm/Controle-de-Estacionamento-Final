import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Cadastro from "./pages/Cadastro";
import Reservas from "./pages/Reservas";
import Disponiveis from "./pages/Disponiveis";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/disponiveis" element={<Disponiveis />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
