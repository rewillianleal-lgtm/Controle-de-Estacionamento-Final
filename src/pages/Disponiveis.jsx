import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { estacionamentoController as controller } from "../controllers/estacionamentoController";

function IconeCarro() {
  return (
    <svg className="vehicle-placeholder-icon" viewBox="0 0 64 64" role="img" aria-label="Ícone de automóvel">
      <path d="M12 35l4-13c1-3 3-5 7-5h18c4 0 6 2 8 5l4 13 3 3v13h-6v-5H14v5H8V38l4-3zm8-13-3 10h30l-3-10c-.5-1.5-1.5-2-3-2H23c-1.5 0-2.5.5-3 2zM15 38a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm34 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill="currentColor" />
    </svg>
  );
}

function formatarEntrada(valor) {
  if (!valor) return "Não registrada";
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return valor;
  return data.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

export default function Disponiveis() {
  const [vagas, setVagas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [selecionada, setSelecionada] = useState(null);

  function atualizar() {
    setVagas(controller.listarTodasAsVagas());
    setReservas(controller.listar());
  }

  useEffect(() => {
    atualizar();
    const aoVoltar = () => atualizar();
    window.addEventListener("focus", aoVoltar);
    window.addEventListener("storage", aoVoltar);
    return () => {
      window.removeEventListener("focus", aoVoltar);
      window.removeEventListener("storage", aoVoltar);
    };
  }, []);

  const ocupadas = reservas.length;
  const livres = vagas.length - ocupadas;

  return (
    <>
      <section className="page-heading parking-heading">
        <div>
          <p className="eyebrow">MAPA DO ESTACIONAMENTO</p>
          <h1>Vagas disponíveis</h1>
          <p className="subtitle">Visualize a ocupação e consulte os dados dos veículos.</p>
        </div>
        <Link to="/cadastro" className="button primary">+ Nova reserva</Link>
      </section>

      <section className="parking-summary" aria-label="Resumo do estacionamento">
        <div className="summary-total"><span className="summary-icon">P</span><strong>{vagas.length}</strong><span>Total de vagas</span></div>
        <div className="summary-item"><i className="summary-dot occupied-dot"/><strong>{ocupadas}</strong><span>Ocupadas</span></div>
        <div className="summary-item"><i className="summary-dot free-dot"/><strong>{livres}</strong><span>Disponíveis</span></div>
      </section>

      <section className="parking-grid-panel">
        <div className="parking-grid-heading">
          <div><h2>Mapa de vagas</h2><p>Clique em uma vaga ocupada para ver os detalhes do veículo.</p></div>
          <div className="parking-legend"><span><i className="legend-busy"/>Ocupada</span><span><i className="legend-free"/>Disponível</span></div>
        </div>

        <div className="parking-grid visual-parking-grid">
          {vagas.map(vaga => {
            const reserva = reservas.find(item => item.vaga === vaga);
            if (reserva) {
              return (
                <button className="visual-spot occupied-spot" key={vaga} type="button" onClick={() => setSelecionada(reserva)} aria-label={`Vaga ${vaga}, ocupada por ${reserva.modelo || "veículo"}`}>
                  <span className="visual-spot-number">{vaga}</span>
                  <span className="visual-vehicle">
                    {reserva.foto ? <img src={reserva.foto} alt={`Veículo ${reserva.modelo || "cadastrado"}`} /> : <IconeCarro />}
                  </span>
                  <span className="visual-vehicle-info">
                    <strong>{reserva.modelo || "Veículo cadastrado"}</strong>
                    <span className="vehicle-color"><i className={`color-dot color-${(reserva.cor || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "") || "unknown"}`} />{reserva.cor || "Cor não informada"}</span>
                    <span className="visual-plate">{reserva.placa}</span>
                  </span>
                  <span className="visual-status busy-status">✓ OCUPADA</span>
                </button>
              );
            }
            return (
              <Link className="visual-spot free-spot" key={vaga} to={`/cadastro?vaga=${vaga}`}>
                <span className="visual-spot-number">{vaga}</span>
                <span className="free-parking-symbol">P</span>
                <span className="visual-status free-status">＋ DISPONÍVEL</span>
              </Link>
            );
          })}
        </div>
        <div className="parking-instruction"><span className="instruction-icon">i</span><span>Clique em uma vaga ocupada para consultar os detalhes do veículo. Clique em uma vaga disponível para iniciar uma reserva.</span></div>
      </section>

      {selecionada && (
        <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelecionada(null); }}>
          <section className="vehicle-modal" role="dialog" aria-modal="true" aria-labelledby="vehicle-modal-title">
            <div className="modal-heading"><div><p className="eyebrow">DETALHES DA VAGA {selecionada.vaga}</p><h2 id="vehicle-modal-title">Informações do veículo</h2></div><button type="button" className="modal-close" onClick={() => setSelecionada(null)} aria-label="Fechar">×</button></div>
            <div className="modal-vehicle-image">{selecionada.foto ? <img src={selecionada.foto} alt={`Veículo ${selecionada.modelo || "cadastrado"}`} /> : <IconeCarro />}</div>
            <div className="modal-details-grid">
              <div><span>Modelo</span><strong>{selecionada.modelo || "Não informado"}</strong></div>
              <div><span>Cor</span><strong>{selecionada.cor || "Não informada"}</strong></div>
              <div><span>Placa</span><strong>{selecionada.placa || "Não informada"}</strong></div>
              <div><span>Proprietário</span><strong>{selecionada.proprietario || "Não informado"}</strong></div>
              <div><span>Apartamento</span><strong>{selecionada.apartamento || "Não informado"}</strong></div>
              <div><span>Bloco</span><strong>{selecionada.bloco || "Não informado"}</strong></div>
              <div className="detail-full"><span>Horário de entrada</span><strong>{formatarEntrada(selecionada.entrada)}</strong></div>
            </div>
            <div className="modal-actions"><button className="button secondary" type="button" onClick={() => setSelecionada(null)}>Fechar</button><Link className="button secondary" to={`/cadastro?editar=${selecionada.id}`}>✎ Editar</Link><Link className="button primary" to="/reservas" onClick={() => setSelecionada(null)}>Ver reservas</Link></div>
          </section>
        </div>
      )}
    </>
  );
}
