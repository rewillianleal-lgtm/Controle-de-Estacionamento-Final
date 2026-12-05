import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";
import { estacionamentoController as controller } from "../controllers/estacionamentoController";

export default function Dashboard() {
  const [reservas, setReservas] = useState([]);
  const [indicadores, setIndicadores] = useState({ total: 12, ocupadas: 0, disponiveis: 12 });

  useEffect(() => {
    setReservas(controller.listar().slice(-4).reverse());
    setIndicadores(controller.obterIndicadores());
  }, []);

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">PAINEL DE CONTROLE</p>
          <h1>Visão geral</h1>
          <p className="subtitle">Acompanhe a ocupação e gerencie as reservas do estacionamento.</p>
        </div>
        <Link className="button primary" to="/cadastro">+ Cadastrar reserva</Link>
      </section>

      <section className="stats-grid">
        <StatCard label="Total de vagas" value={indicadores.total} note="Capacidade do estacionamento" icon="▦" />
        <StatCard label="Vagas ocupadas" value={indicadores.ocupadas} note="Com reserva ativa" icon="▣" tone="red" />
        <StatCard label="Vagas disponíveis" value={indicadores.disponiveis} note="Prontas para reservar" icon="✓" tone="green" />
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Reservas recentes</h2>
            <p className="muted">Últimos veículos cadastrados no sistema.</p>
          </div>
          <Link className="text-link" to="/reservas">Ver todas →</Link>
        </div>
        {reservas.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Vaga</th><th>Veículo</th><th>Proprietário</th><th>Apartamento</th><th>Bloco</th></tr></thead>
              <tbody>{reservas.map(item => (
                <tr key={item.id}>
                  <td><span className="spot-tag">Vaga {item.vaga}</span></td>
                  <td><span className="plate">{item.placa}</span><br/><span className="vehicle-name">{item.modelo} • {item.cor}</span></td>
                  <td>{item.proprietario}</td><td>{item.apartamento}</td><td>{item.bloco}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <EmptyState title="Nenhuma reserva cadastrada" message="Cadastre o primeiro veículo para começar." />}
      </section>
      <section className="dashboard-bottom">
        <div className="info-card">
          <div className="info-symbol">▣</div>
          <div><strong>Visualize as vagas</strong><p>Consulte rapidamente quais espaços estão livres ou ocupados.</p></div>
          <Link to="/disponiveis" className="text-link">Ver estacionamento →</Link>
        </div>
      </section>
    </>
  );
}
