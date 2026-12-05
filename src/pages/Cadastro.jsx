import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { estacionamentoController as controller } from "../controllers/estacionamentoController";

const CORES = ["Branco", "Preto", "Prata", "Cinza", "Vermelho", "Azul", "Verde", "Outra"];
const initialForm = { placa: "", proprietario: "", apartamento: "", bloco: "", modelo: "", cor: "", vaga: "", foto: "" };

function reduzirImagem(arquivo) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onerror = () => reject(new Error("Não foi possível ler a imagem selecionada."));
    leitor.onload = () => {
      const imagem = new Image();
      imagem.onerror = () => reject(new Error("O arquivo selecionado não é uma imagem válida."));
      imagem.onload = () => {
        const limite = 720;
        const proporcao = Math.min(1, limite / Math.max(imagem.width, imagem.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(imagem.width * proporcao);
        canvas.height = Math.round(imagem.height * proporcao);
        canvas.getContext("2d").drawImage(imagem, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      imagem.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });
}

export default function Cadastro() {
  const [form, setForm] = useState(initialForm);
  const [vagas, setVagas] = useState([]);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [processandoFoto, setProcessandoFoto] = useState(false);
  const [reservaEditada, setReservaEditada] = useState(null);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const editarId = params.get("editar");
  const editando = Boolean(reservaEditada);

  useEffect(() => {
    const disponiveis = controller.vagasDisponiveis();
    if (editarId) {
      const reserva = controller.obterPorId(editarId);
      if (reserva) {
        const corPadrao = CORES.includes(reserva.cor);
        setReservaEditada(reserva);
        setVagas([...disponiveis, reserva.vaga].sort());
        setForm({
          ...initialForm,
          ...reserva,
          cor: corPadrao || !reserva.cor ? reserva.cor || "" : "Outra",
          corPersonalizada: corPadrao ? "" : reserva.cor || ""
        });
        return;
      }
      setErro("Reserva não encontrada. Você pode cadastrar uma nova.");
    }
    setReservaEditada(null);
    setVagas(disponiveis);
    const vaga = params.get("vaga");
    if (vaga && disponiveis.includes(vaga)) setForm(current => ({ ...current, vaga }));
  }, [params]);

  function atualizar(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: name === "placa" ? value.toUpperCase() : value }));
    setErro("");
  }

  async function selecionarFoto(event) {
    const arquivo = event.target.files?.[0];
    if (!arquivo) return;
    setErro("");
    if (!arquivo.type.startsWith("image/")) {
      setErro("Selecione um arquivo de imagem (JPG, PNG ou WEBP).");
      event.target.value = "";
      return;
    }
    if (arquivo.size > 8 * 1024 * 1024) {
      setErro("A imagem deve ter no máximo 8 MB.");
      event.target.value = "";
      return;
    }
    try {
      setProcessandoFoto(true);
      const foto = await reduzirImagem(arquivo);
      setForm(current => ({ ...current, foto }));
    } catch (error) {
      setErro(error.message);
    } finally {
      setProcessandoFoto(false);
    }
  }

  function enviar(event) {
    event.preventDefault();
    setErro("");
    try {
      const dados = { ...form, cor: form.cor === "Outra" ? form.corPersonalizada : form.cor };
      delete dados.corPersonalizada;
      if (editando) {
        controller.atualizar(reservaEditada.id, dados);
      } else {
        controller.salvar(dados);
      }
      window.alert(editando ? "Alterações salvas com sucesso!" : "Cadastro realizado com sucesso!");
      setSucesso(true);
      setForm(initialForm);
      setTimeout(() => navigate(editando ? "/disponiveis" : "/reservas"), 900);
    } catch (error) {
      setErro(error.message || "Não foi possível salvar a reserva.");
    }
  }

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">GESTÃO DE ESTACIONAMENTO</p><h1>{editando ? "Editar reserva" : "Cadastro de reserva"}</h1><p className="subtitle">{editando ? `Altere os dados da vaga ${reservaEditada.vaga} e salve as mudanças.` : "Preencha os dados do proprietário e do veículo para reservar uma vaga."}</p></div>
        <Link to="/reservas" className="button secondary">Voltar para listagem</Link>
      </section>
      <section className="panel form-panel">
        <div className="form-section-title"><span className="section-number">01</span><div><h2>Informações da reserva</h2><p className="muted">Os campos identificados com * são obrigatórios. A fotografia é opcional.</p></div></div>
        {erro && <div className="alert error" role="alert">{erro}</div>}
        {sucesso && <div className="alert success" role="status">{editando ? "Alterações salvas com sucesso! Redirecionando..." : "Cadastro realizado com sucesso! Redirecionando..."}</div>}
        <form onSubmit={enviar}>
          <div className="form-grid">
            <label className="field">Placa do veículo *<input name="placa" value={form.placa} onChange={atualizar} maxLength="7" placeholder="Ex.: ABC1D23" required /></label>
            <label className="field">Nome do proprietário *<input name="proprietario" value={form.proprietario} onChange={atualizar} maxLength="70" placeholder="Nome completo" required /></label>
            <label className="field">Número do apartamento *<input name="apartamento" value={form.apartamento} onChange={atualizar} maxLength="10" placeholder="Ex.: 302" required /></label>
            <label className="field">Bloco do apartamento *<input name="bloco" value={form.bloco} onChange={atualizar} maxLength="10" placeholder="Ex.: A" required /></label>
            <label className="field">Modelo do veículo *<input name="modelo" value={form.modelo} onChange={atualizar} maxLength="50" placeholder="Ex.: Honda Civic" required /></label>
            <label className="field">Cor do veículo *<select name="cor" value={form.cor} onChange={atualizar} required><option value="">Selecione a cor</option>{CORES.map(cor => <option key={cor} value={cor}>{cor}</option>)}</select></label>
            {form.cor === "Outra" && <label className="field">Informe a cor *<input name="corPersonalizada" value={form.corPersonalizada || ""} onChange={event => setForm(current => ({ ...current, corPersonalizada: event.target.value }))} placeholder="Digite a cor do veículo" required /></label>}
            <label className="field full">Número da vaga *<select name="vaga" value={form.vaga} onChange={atualizar} required><option value="">Selecione uma vaga disponível</option>{vagas.map(vaga => <option key={vaga} value={vaga}>Vaga {vaga}</option>)}</select></label>
            <div className="field full photo-field">
              <span>Fotografia do veículo <small>(opcional)</small></span>
              <label className="photo-upload" htmlFor="foto-veiculo">
                {form.foto ? <img src={form.foto} alt="Prévia do veículo selecionado" /> : <span className="photo-upload-placeholder"><span className="photo-upload-icon">＋</span><strong>Adicionar fotografia</strong><small>JPG, PNG ou WEBP • até 8 MB</small></span>}
                <input id="foto-veiculo" type="file" accept="image/*" onChange={selecionarFoto} />
              </label>
              {processandoFoto && <small className="muted">Preparando imagem...</small>}
              {form.foto && <button type="button" className="remove-photo" onClick={() => setForm(current => ({ ...current, foto: "" }))}>Remover fotografia</button>}
              <small className="muted">Se não adicionar uma foto, o painel exibirá automaticamente um ícone de automóvel.</small>
            </div>
          </div>
          <div className="form-divider" />
          <div className="form-actions"><Link to={editando ? "/disponiveis" : "/"} className="button secondary">Cancelar</Link><button className="button primary" type="submit" disabled={!vagas.length || processandoFoto}>{editando ? "Salvar alterações" : "Salvar reserva"}</button></div>
          {!vagas.length && <p className="form-hint">Não há vagas disponíveis no momento.</p>}
        </form>
      </section>
    </>
  );
}
