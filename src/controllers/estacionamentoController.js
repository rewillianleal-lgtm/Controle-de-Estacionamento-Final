import { estacionamentoModel } from "../models/estacionamentoModel";

export const estacionamentoController = {
  listar() {
    return estacionamentoModel.listar();
  },

  salvar(dados) {
    const reserva = estacionamentoModel.salvar(dados);
    console.log("Reserva cadastrada com sucesso:", reserva);
    return reserva;
  },

  obterPorId(id) {
    return estacionamentoModel.obterPorId(id);
  },

  atualizar(id, dados) {
    const reserva = estacionamentoModel.atualizar(id, dados);
    console.log("Reserva atualizada com sucesso:", reserva);
    return reserva;
  },

  remover(id) {
    const resultado = estacionamentoModel.remover(id);
    console.log("Reserva removida. ID:", id);
    return resultado;
  },

  filtrar(termo) {
    const busca = termo.trim().toLowerCase();
    if (!busca) return this.listar();

    return this.listar().filter(item =>
      [item.placa, item.proprietario, item.vaga, item.modelo, item.cor, item.apartamento, item.bloco]
        .some(valor => String(valor).toLowerCase().includes(busca))
    );
  },

  vagasDisponiveis() {
    return estacionamentoModel.vagasDisponiveis();
  },

  listarTodasAsVagas() {
    return estacionamentoModel.listarTodasAsVagas();
  },

  obterReservaDaVaga(vaga) {
    return estacionamentoModel.obterReservaDaVaga(vaga);
  },

  obterIndicadores() {
    const reservas = this.listar();
    return {
      total: estacionamentoModel.totalVagas,
      ocupadas: reservas.length,
      disponiveis: estacionamentoModel.totalVagas - reservas.length
    };
  }
};
