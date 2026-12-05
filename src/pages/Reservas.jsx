import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { estacionamentoController as controller } from "../controllers/estacionamentoController";

export default function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(() => { setReservas(controller.listar()); }, []);
  const filtradas = useMemo(() => controller.filtrar(busca), [busca, reservas]);

  function remover(id) {
    if (window.confirm("Tem certeza de que deseja remover esta reserva?")) {
      setReservas(controller.remover(id));
    }
  }

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">GESTÃO DE ESTACIONAMENTO</p><h1>Vagas cadastradas</h1><p className="subtitle">Consulte e gerencie os veículos com reserva ativa.</p></div>
        <Link to="/cadastro" className="button primary">+ Nova reserva</Link>
      </section>
      <section className="panel">
        <div className="panel-heading">
          <div><h2>Reservas registradas</h2><p className="muted">{filtradas.length} registro(s) encontrado(s)</p></div>
          <input className="search-input" value={busca} onChange={event => setBusca(event.target.value)} placeholder="Buscar por placa, nome, vaga..." aria-label="Pesquisar reservas" />
        </div>
        {filtradas.length ? <div className="table-wrap"><table>
          <thead><tr><th>Vaga</th><th>Veículo</th><th>Proprietário</th><th>Apartamento</th><th>Bloco</th><th>Ação</th></tr></thead>
          <tbody>{filtradas.map(item => <tr key={item.id}>
            <td><span className="spot-tag">Vaga {item.vaga}</span></td>
            <td><span className="plate">{item.placa}</span><br/><span className="vehicle-name">{item.modelo} • {item.cor}</span></td>
            <td>{item.proprietario}</td><td>{item.apartamento}</td><td>{item.bloco}</td>
            <td><button className="remove-button" onClick={() => remover(item.id)} type="button">Remover</button></td>
          </tr>)}</tbody>
        </table></div> : <EmptyState title="Nenhuma reserva encontrada" message={busca ? "Tente pesquisar por outro termo." : "As reservas cadastradas aparecerão aqui."} />}
      </section>
    </>
  );
}
